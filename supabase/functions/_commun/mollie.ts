// Outils partagés par les deux fonctions Mollie de L'Archipel des Lumis.
// La clé MOLLIE_KEY (test_… puis live_…) se règle dans Supabase : Edge Functions > Secrets. Elle ne va jamais dans le jeu ni sur GitHub.
import { createClient } from "npm:@supabase/supabase-js@2";

export const API = Deno.env.get("MOLLIE_API") ?? "https://api.mollie.com/v2";
export const PRIX = { mois: { valeur: "11.95", intervalle: "1 month", nom: "par mois" }, an: { valeur: "93.00", intervalle: "12 months", nom: "par an" } } as const;
export type Formule = keyof typeof PRIX;

/* la clé secrète du projet : nouvelle forme (SUPABASE_SECRET_KEYS) ou ancienne (SUPABASE_SERVICE_ROLE_KEY) */
const cleSecrete = () => { try { const k = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}"); if (k.default) return k.default as string; } catch (_) { /* ancienne forme */ } return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!; };
export const base = () => createClient(Deno.env.get("SUPABASE_URL")!, cleSecrete(), { auth: { persistSession: false } });

export async function mollie(chemin: string, methode = "GET", corps?: unknown) {
  const cle = Deno.env.get("MOLLIE_KEY");
  if (!cle) throw new Error("MOLLIE_KEY manquante");
  const r = await fetch(API + chemin, {
    method: methode,
    headers: { Authorization: "Bearer " + cle, "Content-Type": "application/json" },
    body: corps ? JSON.stringify(corps) : undefined,
  });
  const t = await r.text();
  const d = t ? JSON.parse(t) : {};
  if (!r.ok) throw new Error("Mollie " + r.status + " " + (d.detail ?? t).toString().slice(0, 200));
  return d;
}

/* la date de fin d'une période payée, à partir d'une date */
export function ajoute(d: Date, f: Formule) {
  const x = new Date(d);
  if (f == "mois") x.setUTCMonth(x.getUTCMonth() + 1); else x.setUTCFullYear(x.getUTCFullYear() + 1);
  return x;
}
export const jourISO = (d: Date) => d.toISOString().slice(0, 10);
