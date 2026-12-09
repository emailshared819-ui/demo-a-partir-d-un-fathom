// Une tâche qui tourne seule : à heure fixe (schedules.task) ou à la demande (task).
// Exemple : chaque matin, préparer les relances du jour et les déposer pour validation.
import { schedules, task, logger } from "@trigger.dev/sdk";

const SYSTEM_PROMPT = `Tu rédiges des relances courtes et personnalisées pour <client>.
Ton : <ton du client>. Jamais plus de 4 lignes. Toujours une question ouverte à la fin.`;

async function claude(entree: string): Promise<string> {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": process.env.ANTHROPIC_API_KEY!,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.CLAUDE_MODEL || "claude-sonnet-5-5",
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: entree }],
    }),
  });
  if (!r.ok) throw new Error(`API Claude ${r.status}: ${await r.text()}`);
  const data = await r.json();
  return data.content.map((b: { text?: string }) => b.text ?? "").join("");
}

// 1) À la demande : idéal pendant l'appel 2 (« je la lance devant toi »)
export const traiterUnCas = task({
  id: "traiter-un-cas",
  run: async (payload: { entree: string }) => {
    const sortie = await claude(payload.entree);
    logger.info("Résultat", { sortie });
    return { sortie };
  },
});

// 2) Planifiée : du lundi au vendredi à 8 h (heure de Paris)
export const tacheDuMatin = schedules.task({
  id: "tache-du-matin",
  cron: { pattern: "0 8 * * 1-5", timezone: "Europe/Paris" },
  run: async () => {
    // À remplacer par la vraie source du client : Google Sheet, CRM, boîte mail…
    const cas = [
      "Prospect : Marie, agence de 3 personnes, a ouvert l'email 2 fois sans répondre.",
      "Prospect : Karim, indépendant, a demandé les tarifs il y a 5 jours.",
    ];
    const resultats = await traiterUnCas.batchTriggerAndWait(cas.map((entree) => ({ payload: { entree } })));
    // À remplacer : écrire les brouillons là où le client les valide (Sheet, Notion, email à lui-même…)
    logger.info("Relances prêtes", { nombre: resultats.runs.length });
  },
});
