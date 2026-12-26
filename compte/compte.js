/* Lien entre le jeu et le compte des parents. Sans enfant choisi, ce fichier ne fait rien. */
(()=>{const lit=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},ecrit=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const C=window.COMPTE_CFG||{},E=/demo\.html/.test(location.pathname)?null:lit('lumis-enfant',null),actif=!!(C.url&&C.cle);
window.ENFANT=E;window.COMPTE_ACTIF=actif;if(!E)return;
const KJ='lumis-journal-'+E.id,KP='brumes3-e-'+E.id,KR='lumis-rev-'+E.id;
const jour=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
/* a = ce qui attend d'être envoyé, e = envoi en cours (même numéro jusqu'à la réussite), t = secondes du jour sur cet appareil, b = secondes du jour connues en ligne */
let J=Object.assign({a:{},e:null,t:{},b:{}},lit(KJ,{})),envoye='',occupe=0,vu=Date.now(),bloque=0,prevenu=0;
const garde=()=>ecrit(KJ,J),du=()=>{const d=jour();return J.a[d]||(J.a[d]={s:0,n:[]})};
const tot=()=>Math.max(J.b[jour()]||0,0)+(J.t[jour()]||0);
window.COMPTE={note(k,ok,an){const n=du().n,l=n.find(x=>x[0]==k&&x[1]==an);l?(l[2]+=ok?1:0,l[3]++):n.push([k,an,ok?1:0,1]);garde()},
 matiere(){return E.matieres?.length&&Math.random()<.65?E.matieres[Math.floor(Math.random()*E.matieres.length)]:null},secondes:tot};
for(const ev of['pointerdown','keydown','touchstart'])addEventListener(ev,()=>{vu=Date.now()},{passive:true,capture:true});
/* le temps ne compte que si le jeu est visible et que l'enfant a touché l'écran depuis moins d'une minute */
setInterval(()=>{const j=window.JEU_ETAT;if(document.hidden||!j||!j.joue()||bloque)return;if(Date.now()-vu<60000){du().s+=5;const d=jour();J.t={[d]:(J.t[d]||0)+5};garde()}limite()},5000);
function limite(){const m=E.limite_min;if(!m)return;const reste=(m+(lit('lumis-plus-'+E.id,{})[jour()]||0))*60-tot();if(reste<=300&&reste>0&&!prevenu){prevenu=1;JEU_ETAT.dit('Encore 5 minutes de jeu !')}if(reste>0||!JEU_ETAT.libre())return;fin()}
function fin(){bloque=1;JEU_ETAT.garde();pousse();const x=12+Math.floor(Math.random()*8),y=6+Math.floor(Math.random()*4),d=document.createElement('div');d.id='finJ';d.innerHTML='<div><h2>C’est fini pour aujourd’hui !</h2><p>Ton île t’attend demain. Bravo pour ton travail !</p><details><summary>Pour les adultes</summary><p>'+x+' × '+y+' = <input inputmode="numeric" size="4" aria-label="Résultat"> <button>15 minutes de plus</button></p></details></div>';document.body.append(d);d.querySelector('button').onclick=()=>{if(+d.querySelector('input').value!=x*y)return;const k='lumis-plus-'+E.id,p=lit(k,{});ecrit(k,{[jour()]:(p[jour()]||0)+15});d.remove();bloque=0;prevenu=0};JEU_ETAT.voix('C’est fini pour aujourd’hui ! À demain.')}
/* ---------- en ligne ---------- */
let sb=null;const client=()=>sb||(sb=actif&&window.supabase?supabase.createClient(C.url,C.cle):null);
async function pousse(){const s=client();if(!s||occupe||navigator.onLine===false)return;occupe=1;try{const{data:{session}}=await s.auth.getSession();if(!session)return;
 if(!J.e&&Object.values(J.a).some(d=>d.s||d.n.length)){J.e={lot:crypto.randomUUID(),j:J.a};J.a={};garde()}
 if(J.e){const{error}=await s.rpc('ajouter',{p_enfant:E.id,p_lot:J.e.lot,p_jours:J.e.j});if(!error){J.e=null;garde()}}
 const p=localStorage.getItem(KP);if(p&&p!=envoye){const{data,error}=await s.rpc('sauver',{p_enfant:E.id,p_rev:lit(KR,0),p_partie:JSON.parse(p)});if(!error){if(data>=0){ecrit(KR,data);envoye=p}else await ailleurs(s)}}}
 catch(e){}finally{occupe=0}}
/* la partie a avancé sur un autre appareil : on garde une copie d'ici, puis on prend la plus récente */
async function ailleurs(s){const{data,error}=await s.from('enfants').select('partie,rev').eq('id',E.id).single();if(error||!data?.partie)return;try{localStorage.setItem(KP+'-copie',localStorage.getItem(KP)||'')}catch(e){}window.JEU_FIGE=1;localStorage.setItem(KP,JSON.stringify(data.partie));ecrit(KR,data.rev);location.reload()}
async function debut(){const s=client();if(!s)return;try{const{data:{session}}=await s.auth.getSession();if(!session)return;const{data,error}=await s.from('enfants').select('prenom,annee,limite_min,matieres,rev').eq('id',E.id).maybeSingle();if(error)return;
 if(!data){localStorage.removeItem('lumis-enfant');window.JEU_FIGE=1;return location.reload()}
 Object.assign(E,{prenom:data.prenom,annee:data.annee,limite_min:data.limite_min,matieres:data.matieres});ecrit('lumis-enfant',E);if(data.rev>lit(KR,0))return ailleurs(s);
 const{data:t}=await s.from('jours').select('secondes').eq('enfant',E.id).eq('jour',jour()).maybeSingle();const ici=(J.a[jour()]?.s||0)+(J.e?.j?.[jour()]?.s||0);J.b={[jour()]:t?.secondes||0};J.t={[jour()]:ici};garde()}catch(e){}}
addEventListener('load',()=>{debut().then(()=>setInterval(pousse,60000))});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pousse()});window.COMPTE.pousse=pousse})();
