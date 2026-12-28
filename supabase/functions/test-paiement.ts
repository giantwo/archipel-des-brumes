// Lancer : deno run -A supabase/functions/test-paiement.ts (depuis la racine du dépôt : adapter les chemins ./ si besoin)
// faux Mollie + faux Supabase en mémoire, pour vérifier le parcours de paiement
Deno.env.set("SUPABASE_URL","https://faux.supabase.co");Deno.env.set("SUPABASE_SERVICE_ROLE_KEY","srk");Deno.env.set("MOLLIE_KEY","test_x");Deno.env.set("MOLLIE_API","https://faux.mollie/v2");
const T:Record<string,any[]>={abonnements:[],paiements:[],offre:[]};const M:any={pay:{},subs:{},cust:0,del:[]};
const U={id:"11111111-1111-1111-1111-111111111111",email:"p@ex.be"};
const handlers:any[]=[];(Deno as any).serve=(h:any)=>{handlers.push(h)};
const json=(d:any,s=200,h:any={})=>new Response(JSON.stringify(d),{status:s,headers:{"content-type":"application/json",...h}});
globalThis.fetch=(async(input:any,init:any={})=>{const req=input instanceof Request?input:new Request(input,init);const u=new URL(req.url);const m=req.method;const body=req.body?await req.text():"";
 if(u.host=="faux.mollie"){const p=u.pathname.replace("/v2","");
  if(p=="/customers"&&m=="POST")return json({id:"cst_"+(++M.cust)});
  if(p=="/payments"&&m=="POST"){const b=JSON.parse(body);const id="tr_"+Object.keys(M.pay).length;M.pay[id]={id,status:"open",...b,_links:{checkout:{href:"https://pay/"+id}}};return json(M.pay[id],201)}
  let r=p.match(/^\/payments\/(\w+)$/);if(r)return M.pay[r[1]]?json(M.pay[r[1]]):json({detail:"nf"},404);
  r=p.match(/^\/customers\/(\w+)\/subscriptions$/);if(r&&m=="POST"){const b=JSON.parse(body);const id="sub_"+Object.keys(M.subs).length;M.subs[id]={id,...b};return json(M.subs[id],201)}
  r=p.match(/^\/customers\/(\w+)\/subscriptions\/(\w+)$/);if(r&&m=="DELETE"){M.del.push(r[2]);return json({},200)}
  return json({detail:"?"},404)}
 if(u.pathname=="/auth/v1/user"){return (req.headers.get("authorization")=="Bearer bon")?json(U):json({msg:"bad"},401)}
 const t=u.pathname.split("/").pop()!;const tab=T[t];const f:[string,string][]=[];u.searchParams.forEach((v,k)=>{if(k!="select"&&k!="on_conflict"&&k!="columns")f.push([k,v.replace(/^eq\./,"")])});
 const match=(row:any)=>f.every(([k,v])=>String(row[k])==v);
 if(m=="GET"){const rs=tab.filter(match);if((req.headers.get("accept")||"").includes("vnd.pgrst.object")){if(rs.length==1)return json(rs[0]);return json({code:"PGRST116",message:"0 rows"},406)}return json(rs)}
 if(m=="POST"){let b=JSON.parse(body);if(!Array.isArray(b))b=[b];const pk=t=="abonnements"?"parent":"id";for(const o of b){const i=tab.findIndex(x=>x[pk]==o[pk]);if(i>=0)Object.assign(tab[i],o);else tab.push({...o})}return new Response(null,{status:201})}
 if(m=="PATCH"){const b=JSON.parse(body);tab.filter(match).forEach(r=>Object.assign(r,b));return new Response(null,{status:204})}
 return json({},400)}) as any;
await import("./abonnement/index.ts");
await import("./mollie-webhook/index.ts");
const [abo,hook]=handlers;
const appel=async(d:any,jet="bon")=>{const r=await abo(new Request("https://f/abonnement",{method:"POST",headers:{origin:"https://archipeldeslumis.leebr.be",authorization:"Bearer "+jet},body:JSON.stringify(d)}));return [r.status,await r.json(),r.headers.get("access-control-allow-origin")]};
const crochet=async(id:string)=>(await hook(new Request("https://f/h",{method:"POST",body:"id="+id}))).status;
const ok=(c:boolean,t:string)=>{console.log(c?"OK  ":"FAUX",t);if(!c)Deno.exitCode=1};
let r=await appel({action:"commencer",formule:"mois",renonce:true},"mauvais");ok(r[0]==401,"sans session : refusé");
r=await appel({action:"commencer",formule:"mois"});ok(r[0]==400,"sans renonciation : refusé");
r=await appel({action:"commencer",formule:"semaine",renonce:true});ok(r[0]==400,"formule inconnue : refusée");
r=await appel({action:"commencer",formule:"mois",renonce:true,retour:"https://mechant.com/parents.html"});ok(r[0]==200&&r[1].url=="https://pay/tr_0","commencer : lien de paiement");
ok(M.pay.tr_0.redirectUrl=="https://archipeldeslumis.leebr.be/parents.html?paiement=retour","retour vers un site étranger refusé");
ok(M.pay.tr_0.sequenceType=="first"&&M.pay.tr_0.amount.value=="11.95","premier paiement 11,95 € avec mandat");
ok(T.abonnements[0].statut=="attente"&&T.abonnements[0].renonce_le,"abonnement en attente, renonciation datée");
ok(await crochet("tr_0")==200&&T.abonnements[0].statut=="attente","paiement ouvert : rien ne change");
M.pay.tr_0.status="paid";M.pay.tr_0.mandateId="mdt_1";await crochet("tr_0");
const a=T.abonnements[0];const j=(new Date(a.paye_jusqu).getTime()-Date.now())/864e5;
ok(a.statut=="actif"&&j>27&&j<32,"payé : actif pour un mois ("+j.toFixed(1)+" j)");
ok(a.sub=="sub_0"&&M.subs.sub_0.interval=="1 month"&&M.subs.sub_0.startDate==a.paye_jusqu.slice(0,10)&&M.subs.sub_0.mandateId=="mdt_1","abonnement Mollie créé, commence à la fin du mois payé");
const pj=a.paye_jusqu;await crochet("tr_0");ok(a.paye_jusqu==pj&&Object.keys(M.subs).length==1,"même paiement reçu deux fois : rien en double");
r=await appel({action:"commencer",formule:"an",renonce:true});ok(r[0]==409,"déjà abonné : refusé");
M.pay.tr_9={id:"tr_9",status:"paid",sequenceType:"recurring",customerId:"cst_1",subscriptionId:"sub_0",amount:{value:"11.95"},metadata:{parent:U.id,formule:"mois"}};await crochet("tr_9");
const j2=(new Date(a.paye_jusqu).getTime()-new Date(pj).getTime())/864e5;ok(j2>27&&j2<32,"prélèvement suivant : un mois de plus");
M.pay.tr_8={id:"tr_8",status:"failed",sequenceType:"recurring",customerId:"cst_1",amount:{value:"11.95"},metadata:null};await crochet("tr_8");ok(a.statut=="echec","prélèvement raté : échec noté (sans métadonnées, trouvé par le client)");
r=await appel({action:"commencer",formule:"an",renonce:true});ok(r[0]==200&&M.del.includes("sub_0")&&a.sub==null,"repayer après un échec : l'ancien abonnement est arrêté");
const nid=r[1].url.split("/").pop();M.pay[nid].status="paid";M.pay[nid].mandateId="mdt_2";const pj2=a.paye_jusqu;await crochet(nid);
const j3=(new Date(a.paye_jusqu).getTime()-new Date(pj2).getTime())/864e5;ok(a.statut=="actif"&&a.formule=="an"&&j3>364&&j3<367&&a.sub=="sub_1"&&M.subs.sub_1.interval=="12 months","formule à l'an : un an ajouté au temps déjà payé");
r=await appel({action:"arreter"});ok(r[0]==200&&M.del.includes("sub_1")&&a.statut=="arrete"&&a.sub==null&&a.paye_jusqu,"arrêter : Mollie arrêté, le temps payé reste");
ok(r[2]=="https://archipeldeslumis.leebr.be","CORS : notre site");
console.log(JSON.stringify(T.paiements.map(p=>p.id+":"+p.statut)));
// famille de l'offre : le premier paiement commence après son année offerte
T.offre.push({parent:"22222222-2222-2222-2222-222222222222",prise_le:new Date(Date.now()-300*864e5).toISOString()});
T.abonnements.push({parent:"22222222-2222-2222-2222-222222222222",client:"cst_9",statut:"attente",formule:"mois"});
M.pay.tr_50={id:"tr_50",status:"paid",sequenceType:"first",customerId:"cst_9",mandateId:"m",amount:{value:"11.95"},metadata:{parent:"22222222-2222-2222-2222-222222222222",formule:"mois"}};await crochet("tr_50");
const b2=T.abonnements[1];const jb=(new Date(b2.paye_jusqu).getTime()-Date.now())/864e5;ok(jb>93&&jb<98,"famille de l'offre : payé jusqu'à la fin de l'offre + 1 mois ("+jb.toFixed(0)+" j)");
