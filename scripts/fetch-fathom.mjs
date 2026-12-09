#!/usr/bin/env node
// Récupère le résumé et la transcription d'un lien de partage Fathom.
//
// Usage :
//   node scripts/fetch-fathom.mjs <lien-fathom> [dossier-de-sortie]
//
// Écrit <dossier>/fathom.md (titre, date, résumé, transcription).
// Par défaut le dossier est demos/<slug-du-titre>/.
// Si le dossier contient déjà un appel (même client, autre appel), le script
// n'écrase rien : il écrit fathom-2.md, fathom-3.md… Si ce lien est déjà
// dans le dossier, il réécrit le même fichier.
//
// Pourquoi un vrai navigateur : une page Fathom est vide tant que son
// JavaScript n'a pas tourné. Un simple fetch / curl / WebFetch ne récupère
// qu'une coquille avec "Network Error". Playwright ouvre une vraie page
// Chromium (headless), attend le rendu, clique sur "Transcript" et lit le texte.

import { chromium } from "playwright";
import { mkdir, writeFile, readdir, readFile } from "node:fs/promises";
import path from "node:path";

const url = process.argv[2];
if (!url || !/^https:\/\/(www\.)?fathom\.video\/share\//.test(url)) {
  console.error("Usage : node scripts/fetch-fathom.mjs https://fathom.video/share/XXXX [dossier]");
  process.exit(1);
}

const slugify = (s) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/@.*$/, "") // retire "@ 25 nov. 2026 - 10:30 ..." du titre
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "appel";

// Texte d'interface Fathom à retirer du résultat
const NOISE = [
  /^Get your own free AI Notetaker.*$/m,
  /^Sign In$/m,
  /^\d+ mins?$/m,
  /^0:00$/m,
  /^1$/m,
  /^SUMMARY$/m,
  /^TRANSCRIPT$/m,
  /^ASK FATHOM$/m,
  /^Enhanced$/m,
  /^🗣️\w+$/m,
  /^Copy Summary$/m,
  /^Copy Transcript$/m,
  /^Resume Auto-Scroll$/m,
  /^Share$/m,
];
const clean = (t) => {
  let out = t;
  for (const re of NOISE) out = out.replace(new RegExp(re.source, "gm"), "");
  return out.replace(/\n{3,}/g, "\n\n").trim();
};

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ locale: "fr-FR" });
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60_000 });

  // Attendre que l'appli Fathom ait rendu ses onglets (le titre change aussi)
  await page.getByRole("button", { name: /transcript/i }).first().waitFor({ timeout: 45_000 });
  await page.waitForTimeout(1500);

  const title = (await page.title()).trim();

  // Durée affichée par Fathom (« 24 mins »), avant nettoyage
  const raw0 = await page.evaluate(() => document.body.innerText);
  const dureeMatch = raw0.match(/^(\d+)\s*mins?$/m);
  let dureeMin = dureeMatch ? Number(dureeMatch[1]) : null;

  // 1) Résumé (onglet affiché par défaut). Il arrive quelques secondes après
  //    le reste de la page ; on attend qu'il apparaisse (max 20 s). Il peut
  //    ne jamais venir si Fathom n'en a pas généré pour cet appel.
  let summary = "";
  for (let i = 0; i < 20; i++) {
    summary = clean(await page.evaluate(() => document.body.innerText));
    if (summary.length > 400) break;
    await page.waitForTimeout(1000);
  }

  // 2) Transcription
  await page.getByRole("button", { name: /transcript/i }).first().click();
  await page.waitForTimeout(2500);
  // Fait défiler le panneau au cas où la liste se charge au fil du scroll
  await page.evaluate(async () => {
    const els = [...document.querySelectorAll("*")].filter(
      (e) => e.scrollHeight > e.clientHeight + 200 && getComputedStyle(e).overflowY !== "visible"
    );
    for (const el of els) {
      for (let y = 0; y < el.scrollHeight; y += 800) {
        el.scrollTop = y;
        await new Promise((r) => setTimeout(r, 60));
      }
    }
  });
  const rawT = await page.evaluate(() => document.body.innerText);
  if (dureeMin === null) { const m = rawT.match(/^(\d+)\s*mins?$/m); if (m) dureeMin = Number(m[1]); }
  let transcript = clean(rawT);

  // Fathom répète en fin de page le panneau latéral (titre, date, ACTION ITEMS,
  // YOUR/THEIR QUESTIONS). On le coupe de la transcription.
  {
    const lines = transcript.split("\n");
    const markers = /^(ACTION ITEMS|YOUR QUESTIONS|THEIR QUESTIONS|Copy for .*|Copy Follow-up Email)$/;
    let cut = -1;
    for (let i = Math.floor(lines.length / 2); i < lines.length; i++) {
      if (markers.test(lines[i].trim())) { cut = i; break; }
    }
    if (cut > 0) {
      // remonter au-dessus du titre et de la date répétés juste avant
      let start = cut;
      for (let k = 1; k <= 4 && start - 1 >= 0; k++) {
        const l = lines[start - 1].trim();
        if (l === "" || l === title || /^[A-Z][a-z]{2} \d{1,2}, \d{4}$/.test(l) || title.startsWith(l)) start--;
        else break;
      }
      transcript = lines.slice(0, start).join("\n").trim();
    }
  }

  // Pas de vrai résumé : Fathom affiche alors la même chose dans les deux onglets
  if (summary && transcript && summary.slice(0, 300) === transcript.slice(0, 300)) summary = "";

  const avertissements = [];
  if (dureeMin !== null && dureeMin < 5) avertissements.push(`appel très court (${dureeMin} min)`);
  if (transcript.length < 1500) avertissements.push(`transcription très courte (${transcript.length} caractères)`);

  if (transcript.length < 200 && summary.length < 200) {
    throw new Error("Page vide : le lien est-il bien public (partage activé dans Fathom) ?");
  }

  const outDir = process.argv[3] || path.join("demos", slugify(title));
  await mkdir(outDir, { recursive: true });
  const md = [
    `# ${title}`,
    "",
    `Source : ${url}`,
    `Récupéré le : ${new Date().toISOString().slice(0, 10)}`,
    `Durée : ${dureeMin !== null ? dureeMin + " min" : "inconnue"}`,
    ...(avertissements.length ? ["", `> ATTENTION : ${avertissements.join(", ")}. Vérifie qu'il y a assez de matière avant de continuer.`] : []),
    "",
    "> Les noms des intervenants et certains mots (noms propres, sigles) sont souvent mal transcrits : recoupe avec le contexte.",
    "",
    "## Résumé Fathom",
    "",
    summary || "_(pas de résumé généré par Fathom)_",
    "",
    "## Transcription",
    "",
    transcript,
    "",
  ].join("\n");
  // Un dossier = un client. Plusieurs appels : fathom.md, fathom-2.md, fathom-3.md…
  const existants = (await readdir(outDir)).filter((f) => /^fathom(-\d+)?\.md$/.test(f));
  let nom = null;
  for (const f of existants) {
    const contenu = await readFile(path.join(outDir, f), "utf8");
    if (contenu.includes(`Source : ${url}`)) nom = f; // même lien : on remplace
  }
  if (!nom) nom = existants.length === 0 ? "fathom.md" : `fathom-${existants.length + 1}.md`;
  const file = path.join(outDir, nom);
  await writeFile(file, md, "utf8");
  console.log(JSON.stringify({ title, file, appelsDansLeDossier: existants.includes(nom) ? existants.length : existants.length + 1, dureeMin, summaryChars: summary.length, transcriptChars: transcript.length, avertissements }));
} finally {
  await browser.close();
}
