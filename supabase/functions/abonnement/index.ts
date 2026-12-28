// Appelée par l'espace parents (connecté) : commencer un abonnement ou l'arrêter.
// Le parent est reconnu par son jeton de session, vérifié ici (verify_jwt est désactivé, car les nouvelles clés Supabase ne passent pas ce contrôle).
import { PRIX, Formule, base, mollie } from "../_commun/mollie.ts";

const ORIGINES = /^(https:\/\/archipeldeslumis\.leebr\.be|https:\/\/giantwo\.github\.io|http:\/\/localhost(:\d+)?|http:\/\/127\.0\.0\.1(:\d+)?)$/;
const entetes = (o: string) => ({
  "Access-Control-Allow-Origin": ORIGINES.test(o) ? o : "https://archipeldeslumis.leebr.be",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
});

Deno.serve(async (req) => {
  const o = req.headers.get("origin") ?? "";
  const rep = (d: unknown, s = 200) => new Response(JSON.stringify(d), { status: s, headers: entetes(o) });
  if (req.method == "OPTIONS") return new Response(null, { headers: entetes(o) });
  if (req.method != "POST") return rep({ erreur: "méthode" }, 405);
  try {
    const db = base();
    const jeton = (req.headers.get("authorization") ?? "").replace(/^Bearer /i, "");
    const { data: { user } } = await db.auth.getUser(jeton);
    if (!user) return rep({ erreur: "connexion" }, 401);
    const { action, formule, retour, renonce } = await req.json();
    const { data: ab } = await db.from("abonnements").select("*").eq("parent", user.id).maybeSingle();

    if (action == "commencer") {
      if (!(formule in PRIX)) return rep({ erreur: "formule" }, 400);
      if (renonce !== true) return rep({ erreur: "renonciation" }, 400);
      if (ab?.statut == "actif" && ab.sub) return rep({ erreur: "deja" }, 409);
      const f = formule as Formule;
      // un ancien abonnement dont le prélèvement a raté est arrêté : le nouveau paiement en crée un propre
      if (ab?.sub && ab.client && ab.statut != "actif") {
        try { await mollie(`/customers/${ab.client}/subscriptions/${ab.sub}`, "DELETE"); } catch (_) { /* déjà arrêté */ }
        await db.from("abonnements").update({ sub: null }).eq("parent", user.id);
      }
      let client = ab?.client;
      if (!client) client = (await mollie("/customers", "POST", { email: user.email, metadata: { parent: user.id } })).id;
      // l'adresse de retour doit être une page parents.html d'un de nos sites
      let url = "https://archipeldeslumis.leebr.be/parents.html";
      try { const u = new URL(retour); if (ORIGINES.test(u.origin) && u.pathname.endsWith("/parents.html")) url = u.origin + u.pathname; } catch (_) { /* adresse par défaut */ }
      const webhook = Deno.env.get("SUPABASE_URL") + "/functions/v1/mollie-webhook";
      const p = await mollie("/payments", "POST", {
        amount: { currency: "EUR", value: PRIX[f].valeur },
        description: "L'Archipel des Lumis, abonnement " + PRIX[f].nom,
        customerId: client, sequenceType: "first", locale: "fr_BE",
        redirectUrl: url + "?paiement=retour", webhookUrl: webhook,
        metadata: { parent: user.id, formule: f },
      });
      await db.from("abonnements").upsert({ parent: user.id, client, formule: f, statut: ab?.statut == "actif" ? "actif" : "attente", renonce_le: new Date().toISOString(), maj: new Date().toISOString() });
      await db.from("paiements").upsert({ id: p.id, parent: user.id, montant: +PRIX[f].valeur, statut: p.status, sequence: "first" });
      return rep({ url: p._links.checkout.href });
    }

    if (action == "arreter") {
      if (ab?.sub && ab.client) {
        try { await mollie(`/customers/${ab.client}/subscriptions/${ab.sub}`, "DELETE"); }
        catch (e) { if (!/ 404 | 410 | 422 /.test(" " + String(e) + " ")) throw e; }
      }
      if (ab) await db.from("abonnements").update({ statut: "arrete", sub: null, maj: new Date().toISOString() }).eq("parent", user.id);
      return rep({ ok: true });
    }
    return rep({ erreur: "action" }, 400);
  } catch (e) {
    console.error(e);
    return rep({ erreur: "serveur" }, 500);
  }
});
