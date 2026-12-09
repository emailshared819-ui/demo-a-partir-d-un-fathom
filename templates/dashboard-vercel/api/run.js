// POST /api/run  { entree: string }  →  { sortie: string }
// La clé reste côté serveur : ANTHROPIC_API_KEY dans les variables d'environnement Vercel.
import { SYSTEM_PROMPT, MODEL } from "./prompt.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST uniquement" });
  const entree = (req.body?.entree || "").toString().slice(0, 8000);
  if (!entree) return res.status(400).json({ error: "Champ « entree » vide" });
  if (!process.env.ANTHROPIC_API_KEY) return res.status(503).json({ error: "ANTHROPIC_API_KEY manquante" });

  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 2000,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: entree }],
    }),
  });
  if (!r.ok) return res.status(502).json({ error: `API Claude : ${r.status}`, detail: await r.text() });
  const data = await r.json();
  const sortie = data.content.filter((b) => b.type === "text").map((b) => b.text).join("\n");
  res.status(200).json({ sortie });
}
