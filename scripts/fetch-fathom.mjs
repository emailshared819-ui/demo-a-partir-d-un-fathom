#!/usr/bin/env node
// Récupère le résumé et la transcription d'un lien de partage Fathom.
//
// Usage :
//   node scripts/fetch-fathom.mjs <lien-fathom> [dossier-de-sortie]
//
// Écrit <dossier>/fathom.md (titre, date, résumé, transcription).
// Par défaut le dossier est demos/<slug-du-titre>/.
//
// Pourquoi un vrai navigateur : une page Fathom est vide tant que son
// JavaScript n'a pas tourné. Un simple fetch / curl / WebFetch ne récupère
// qu'une coquille avec "Network Error". Playwright ouvre une vraie page
// Chromium (headless), attend le rendu, clique sur "Transcript" et lit le texte.

import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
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
  const transcript = clean(await page.evaluate(() => document.body.innerText));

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
  const file = path.join(outDir, "fathom.md");
  await writeFile(file, md, "utf8");
  console.log(JSON.stringify({ title, file, summaryChars: summary.length, transcriptChars: transcript.length }));
} finally {
  await browser.close();
}
