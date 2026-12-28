// Appelée par Mollie à chaque changement d'un paiement (corps : id=tr_…).
// On ne croit jamais le corps : on relit le paiement chez Mollie avec notre clé, puis on met la base à jour.
// Un même paiement peut arriver plusieurs fois : la période n'est allongée qu'une fois (table paiements).
import { PRIX, Formule, base, mollie, ajoute, jourISO } from "../_commun/mollie.ts";

Deno.serve(async (req) => {
  if (req.method != "POST") return new Response("ok");
  try {
    const id = new URLSearchParams(await req.text()).get("id") ?? "";
    if (!/^tr_\w+$/.test(id)) return new Response("ok");
    const p = await mollie("/payments/" + id);
    const db = base();
    // le parent : dans les métadonnées du premier paiement, ou par le client Mollie pour les suivants
    const { data: ab } = p.metadata?.parent
      ? await db.from("abonnements").select("*").eq("parent", p.metadata.parent).maybeSingle()
      : await db.from("abonnements").select("*").eq("client", p.customerId).maybeSingle();
    if (!ab) return new Response("ok");
    const f = (p.metadata?.formule ?? ab.formule) as Formule;
    if (!(f in PRIX)) return new Response("ok");
    const { data: avant } = await db.from("paiements").select("statut").eq("id", id).maybeSingle();
    await db.from("paiements").upsert({ id, parent: ab.parent, montant: +p.amount.value, statut: p.status, sequence: p.sequenceType });
    const maintenant = new Date();

    if (p.status == "paid" && avant?.statut != "paid") {
      // la période payée commence après le temps déjà payé, ou après l'année offerte, jamais avant aujourd'hui
      const { data: of } = await db.from("offre").select("prise_le").eq("parent", ab.parent).maybeSingle();
      const finOffre = of ? new Date(new Date(of.prise_le).setUTCFullYear(new Date(of.prise_le).getUTCFullYear() + 1)) : maintenant;
      const depart = new Date(Math.max(maintenant.getTime(), finOffre.getTime(), ab.paye_jusqu ? new Date(ab.paye_jusqu).getTime() : 0));
      const fin = ajoute(depart, f);
      const maj: Record<string, unknown> = { paye_jusqu: fin.toISOString(), statut: "actif", formule: f, maj: maintenant.toISOString() };
      if (p.sequenceType == "first") {
        // le premier paiement crée le mandat : l'abonnement prend le relais à la fin de la période payée
        const s = await mollie(`/customers/${p.customerId}/subscriptions`, "POST", {
          amount: { currency: "EUR", value: PRIX[f].valeur }, interval: PRIX[f].intervalle,
          description: "L'Archipel des Lumis " + PRIX[f].nom, startDate: jourISO(fin),
          mandateId: p.mandateId, webhookUrl: Deno.env.get("SUPABASE_URL") + "/functions/v1/mollie-webhook",
          metadata: { parent: ab.parent, formule: f },
        });
        maj.sub = s.id;
      }
      await db.from("abonnements").update(maj).eq("parent", ab.parent);
    } else if (["failed", "expired", "canceled"].includes(p.status) && avant?.statut != p.status) {
      // premier paiement raté : rien n'est perdu, le parent peut réessayer ; prélèvement raté : la marge de 7 jours laisse le temps
      if (p.sequenceType == "first" && ab.statut == "attente") await db.from("abonnements").update({ statut: "echec", maj: maintenant.toISOString() }).eq("parent", ab.parent);
      else if (p.sequenceType == "recurring") await db.from("abonnements").update({ statut: "echec", maj: maintenant.toISOString() }).eq("parent", ab.parent);
    }
    return new Response("ok");
  } catch (e) {
    console.error(e);
    return new Response("erreur", { status: 500 });
  }
});
