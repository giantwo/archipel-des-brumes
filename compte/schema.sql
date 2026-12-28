-- L'Archipel des Lumis : comptes des parents, univers des enfants, suivi des apprentissages.
-- Peut être relancé sans danger. Chaque parent ne voit que ses enfants (Row Level Security).
create table if not exists public.parents(
  id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  code_hash text check (length(code_hash)<=128),
  consentement timestamptz not null default now(),
  resume_hebdo boolean not null default false);
create table if not exists public.enfants(
  id uuid primary key default gen_random_uuid(),
  parent uuid not null default auth.uid() references public.parents(id) on delete cascade,
  prenom text not null check (length(trim(prenom)) between 1 and 24),
  annee smallint not null check (annee between 1 and 6),
  couleur smallint not null default 0 check (couleur between 0 and 7),
  limite_min smallint check (limite_min between 5 and 240),
  matieres text[] not null default '{}' check (cardinality(matieres)<=8),
  partie jsonb check (partie is null or length(partie::text)<400000),
  rev integer not null default 0,
  dernier_lot uuid,
  cree_le timestamptz not null default now());
create index if not exists enfants_parent on public.enfants(parent);
create table if not exists public.jours(
  enfant uuid not null references public.enfants(id) on delete cascade,
  jour date not null, secondes integer not null default 0 check (secondes between 0 and 86400),
  primary key(enfant,jour));
create table if not exists public.resultats(
  enfant uuid not null references public.enfants(id) on delete cascade,
  jour date not null, notion text not null check (length(notion)<=60), annee smallint not null check (annee between 1 and 6),
  essais integer not null default 0 check (essais>=0), reussis integer not null default 0 check (reussis between 0 and essais),
  primary key(enfant,jour,notion,annee));

alter table public.parents enable row level security;
alter table public.enfants enable row level security;
alter table public.jours enable row level security;
alter table public.resultats enable row level security;
revoke all on public.parents,public.enfants,public.jours,public.resultats from anon,authenticated;
grant select,insert,update on public.parents to authenticated;
grant select,insert,update,delete on public.enfants to authenticated;
grant select,insert,update on public.jours,public.resultats to authenticated;

drop policy if exists p_parents on public.parents;
create policy p_parents on public.parents for all to authenticated using (id=(select auth.uid())) with check (id=(select auth.uid()));
drop policy if exists p_enfants on public.enfants;
create policy p_enfants on public.enfants for all to authenticated using (parent=(select auth.uid())) with check (parent=(select auth.uid()));
drop policy if exists p_jours on public.jours;
create policy p_jours on public.jours for all to authenticated using (exists(select 1 from public.enfants e where e.id=enfant and e.parent=(select auth.uid()))) with check (exists(select 1 from public.enfants e where e.id=enfant and e.parent=(select auth.uid())));
drop policy if exists p_resultats on public.resultats;
create policy p_resultats on public.resultats for all to authenticated using (exists(select 1 from public.enfants e where e.id=enfant and e.parent=(select auth.uid()))) with check (exists(select 1 from public.enfants e where e.id=enfant and e.parent=(select auth.uid())));

-- huit univers au plus par parent
create or replace function public.max_enfants() returns trigger language plpgsql set search_path='' as $$
begin if (select count(*) from public.enfants where parent=new.parent)>=8 then raise exception 'Huit enfants au maximum'; end if; return new; end $$;
drop trigger if exists t_max_enfants on public.enfants;
create trigger t_max_enfants before insert on public.enfants for each row execute function public.max_enfants();

-- le jeu envoie ce qui s'est passé ; un même envoi répété ne compte qu'une fois
create or replace function public.ajouter(p_enfant uuid,p_lot uuid,p_jours jsonb) returns boolean language plpgsql security invoker set search_path='' as $$
declare j record; r record; d date;
begin
  update public.enfants set dernier_lot=p_lot where id=p_enfant and dernier_lot is distinct from p_lot;
  if not found then return false; end if;
  for j in select * from jsonb_each(p_jours) loop
    d:=j.key::date; if d>current_date+1 or d<current_date-60 then continue; end if;
    insert into public.jours as t(enfant,jour,secondes) values(p_enfant,d,least(86400,greatest(0,coalesce((j.value->>'s')::int,0))))
      on conflict(enfant,jour) do update set secondes=least(86400,t.secondes+excluded.secondes);
    for r in select x->>0 n,(x->>1)::int a,(x->>2)::int ok,(x->>3)::int tot from jsonb_array_elements(coalesce(j.value->'n','[]')) x loop
      if r.tot>0 then insert into public.resultats as t(enfant,jour,notion,annee,essais,reussis) values(p_enfant,d,left(r.n,60),r.a,r.tot,least(r.ok,r.tot))
        on conflict(enfant,jour,notion,annee) do update set essais=t.essais+excluded.essais,reussis=t.reussis+excluded.reussis; end if;
    end loop;
  end loop; return true;
end $$;

-- sauvegarde : refuse d'écraser une partie plus récente venue d'un autre appareil (rend -1)
create or replace function public.sauver(p_enfant uuid,p_rev integer,p_partie jsonb) returns integer language plpgsql security invoker set search_path='' as $$
declare v integer; begin
  update public.enfants set partie=p_partie,rev=rev+1 where id=p_enfant and rev=p_rev returning rev into v; return coalesce(v,-1); end $$;

-- le parent efface son compte et tout ce qui va avec
create or replace function public.effacer_compte() returns void language plpgsql security definer set search_path='' as $$
begin if auth.uid() is null then raise exception 'non connecté'; end if; delete from auth.users where id=auth.uid(); end $$;
revoke all on function public.ajouter(uuid,uuid,jsonb),public.sauver(uuid,integer,jsonb),public.effacer_compte() from public,anon;
grant execute on function public.ajouter(uuid,uuid,jsonb),public.sauver(uuid,integer,jsonb),public.effacer_compte() to authenticated;


-- responsables du jeu : liste fermée, invisible et non modifiable depuis le site.
-- Ajouter un responsable, depuis Supabase seulement : insert into public.admins select id from auth.users where email='…';
create table if not exists public.admins(id uuid primary key references auth.users(id) on delete cascade);
alter table public.admins enable row level security;
revoke all on public.admins from anon,authenticated;
create or replace function public.est_admin() returns boolean language sql stable security definer set search_path='' as $$
  select exists(select 1 from public.admins where id=(select auth.uid())) $$;
-- offre de lancement : 30 places, prises dans l'ordre où les comptes parents sont terminés (email confirmé, accord donné).
-- Une place prise le reste, même si le compte est effacé ; les responsables du jeu n'en prennent pas.
create table if not exists public.offre(
  place smallint primary key check (place between 1 and 30),
  parent uuid unique references public.parents(id) on delete set null,
  prise_le timestamptz not null default now());
alter table public.offre enable row level security;
revoke all on public.offre from anon,authenticated;
grant select on public.offre to authenticated;
drop policy if exists p_offre on public.offre;
create policy p_offre on public.offre for select to authenticated using (parent=(select auth.uid()));
create or replace function public.prendre_place() returns trigger language plpgsql security definer set search_path='' as $$
declare n integer; begin
  if exists(select 1 from public.admins where id=new.id) then return new; end if;
  perform pg_advisory_xact_lock(hashtext('offre'));
  select count(*) into n from public.offre;
  if n<30 then insert into public.offre(place,parent) values(n+1,new.id) on conflict do nothing; end if;
  return new; end $$;
revoke all on function public.prendre_place() from public,anon,authenticated;
drop trigger if exists t_prendre_place on public.parents;
create trigger t_prendre_place after insert on public.parents for each row execute function public.prendre_place();
-- lu par la page d'accueil, sans compte : un seul nombre, rien sur les familles
create or replace function public.places_offre() returns integer language sql stable security definer set search_path='' as $$
  select greatest(0,30-count(*))::int from public.offre $$;
revoke all on function public.places_offre() from public;
grant execute on function public.places_offre() to anon,authenticated;
-- les prénoms ne sont pas transmis : seulement l'année et les chiffres
create or replace function public.admin_inscrits() returns jsonb language plpgsql stable security definer set search_path='' as $$
begin if not public.est_admin() then raise exception 'réservé au responsable'; end if;
return coalesce((select jsonb_agg(jsonb_build_object('email',u.email,'cree',u.created_at,'confirme',u.email_confirmed_at is not null,'place',(select o.place from public.offre o where o.parent=u.id),'enfants',
  coalesce((select jsonb_agg(jsonb_build_object('id',e.id,'annee',e.annee,'dernier',(select max(j.jour) from public.jours j where j.enfant=e.id),
    'total',(select coalesce(sum(j.secondes),0) from public.jours j where j.enfant=e.id),
    's7',(select coalesce(sum(j.secondes),0) from public.jours j where j.enfant=e.id and j.jour>current_date-7),
    'e7',(select coalesce(sum(r.essais),0) from public.resultats r where r.enfant=e.id and r.jour>current_date-7),
    'r7',(select coalesce(sum(r.reussis),0) from public.resultats r where r.enfant=e.id and r.jour>current_date-7)) order by e.cree_le)
    from public.enfants e where e.parent=u.id),'[]')) order by u.created_at desc) from auth.users u),'[]'); end $$;
create or replace function public.admin_suivi(p_enfant uuid,p_depuis date) returns jsonb language plpgsql stable security definer set search_path='' as $$
begin if not public.est_admin() then raise exception 'réservé au responsable'; end if;
return jsonb_build_object('jours',coalesce((select jsonb_agg(jsonb_build_object('jour',jour,'secondes',secondes)) from public.jours where enfant=p_enfant and jour>=p_depuis),'[]'),
  'resultats',coalesce((select jsonb_agg(jsonb_build_object('jour',jour,'notion',notion,'annee',annee,'essais',essais,'reussis',reussis)) from public.resultats where enfant=p_enfant and jour>=p_depuis),'[]')); end $$;
revoke all on function public.est_admin(),public.admin_inscrits(),public.admin_suivi(uuid,date) from public,anon;
grant execute on function public.est_admin(),public.admin_inscrits(),public.admin_suivi(uuid,date) to authenticated;

-- ---------- abonnements (Mollie) et offre des 30 ----------
-- Une famille = un compte parent. Accès au jeu : place offerte (1 an) ou abonnement payé (paiement dès l'inscription, pas d'essai).
-- La place offerte n'est plus prise toute seule : la famille la demande (prendre_offre), en confirmant le groupe Facebook ou en donnant son numéro pour WhatsApp.
drop trigger if exists t_prendre_place on public.parents;
alter table public.offre add column if not exists facebook boolean not null default false;
alter table public.offre add column if not exists telephone text check (telephone is null or telephone ~ '^\+?[0-9 ./-]{8,20}$');
create or replace function public.prendre_offre(p_facebook boolean,p_tel text) returns smallint language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid(); n integer; t text:=nullif(trim(coalesce(p_tel,'')),''); pl smallint; begin
  if u is null then raise exception 'non connecté'; end if;
  if not exists(select 1 from public.parents where id=u) then raise exception 'compte incomplet'; end if;
  if not coalesce(p_facebook,false) and t is null then raise exception 'facebook ou téléphone'; end if;
  if t is not null and t !~ '^\+?[0-9 ./-]{8,20}$' then raise exception 'téléphone'; end if;
  select place into pl from public.offre where parent=u; if pl is not null then return pl; end if;
  perform pg_advisory_xact_lock(hashtext('offre'));
  select count(*) into n from public.offre;
  if n>=30 then raise exception 'plus de place'; end if;
  insert into public.offre(place,parent,facebook,telephone) values(n+1,u,coalesce(p_facebook,false),t) returning place into pl;
  return pl; end $$;
revoke all on function public.prendre_offre(boolean,text) from public,anon;
grant execute on function public.prendre_offre(boolean,text) to authenticated;
create table if not exists public.abonnements(
  parent uuid primary key references public.parents(id) on delete cascade,
  client text,
  sub text,
  formule text check (formule in ('mois','an')),
  statut text not null default 'attente' check (statut in ('attente','actif','arrete','echec')),
  paye_jusqu timestamptz,
  renonce_le timestamptz,
  maj timestamptz not null default now());
create table if not exists public.paiements(
  id text primary key,
  parent uuid references public.parents(id) on delete set null,
  montant numeric(8,2) not null,
  statut text not null,
  sequence text,
  cree_le timestamptz not null default now());
create index if not exists paiements_parent on public.paiements(parent);
alter table public.abonnements enable row level security;
alter table public.paiements enable row level security;
revoke all on public.abonnements,public.paiements from anon,authenticated;
grant select on public.abonnements,public.paiements to authenticated;
drop policy if exists p_abonnements on public.abonnements;
create policy p_abonnements on public.abonnements for select to authenticated using (parent=(select auth.uid()));
drop policy if exists p_paiements on public.paiements;
create policy p_paiements on public.paiements for select to authenticated using (parent=(select auth.uid()));
-- l'accès de la famille connectée ; un abonnement actif garde 7 jours de marge (un prélèvement SEPA peut prendre quelques jours)
create or replace function public.acces() returns jsonb language plpgsql stable security definer set search_path='' as $$
declare u uuid:=auth.uid(); o timestamptz; a public.abonnements; fin timestamptz;
begin
  if u is null then return jsonb_build_object('ok',false,'raison','connexion'); end if;
  if exists(select 1 from public.admins where id=u) then return jsonb_build_object('ok',true,'raison','responsable'); end if;
  select prise_le+interval '1 year' into o from public.offre where parent=u;
  select * into a from public.abonnements where parent=u;
  fin:=greatest(coalesce(o,'-infinity'),coalesce(a.paye_jusqu+case when a.statut='actif' then interval '7 days' else interval '0' end,'-infinity'));
  return jsonb_build_object('ok',fin>now(),'fin',case when fin>'-infinity' then fin end,'offre',o,'statut',a.statut,'formule',a.formule,'paye_jusqu',a.paye_jusqu,'places',(select greatest(0,30-count(*))::int from public.offre),
    'raison',case when o>now() then 'offre' when a.paye_jusqu>now() then 'abonnement' when o is null and a.paye_jusqu is null then 'aucun' else 'fini' end); end $$;
revoke all on function public.acces() from public,anon;
grant execute on function public.acces() to authenticated;
-- on n'efface pas un compte qui a encore un abonnement en cours chez Mollie : l'espace parents l'arrête d'abord
create or replace function public.effacer_compte() returns void language plpgsql security definer set search_path='' as $$
begin if auth.uid() is null then raise exception 'non connecté'; end if;
  if exists(select 1 from public.abonnements where parent=auth.uid() and statut='actif' and sub is not null) then raise exception 'abonnement en cours'; end if;
  delete from auth.users where id=auth.uid(); end $$;
-- la liste du responsable montre aussi l'offre (Facebook, téléphone pour WhatsApp) et l'abonnement
create or replace function public.admin_inscrits() returns jsonb language plpgsql stable security definer set search_path='' as $$
begin if not public.est_admin() then raise exception 'réservé au responsable'; end if;
return coalesce((select jsonb_agg(jsonb_build_object('email',u.email,'cree',u.created_at,'confirme',u.email_confirmed_at is not null,'place',(select o.place from public.offre o where o.parent=u.id),
  'facebook',(select o.facebook from public.offre o where o.parent=u.id),'telephone',(select o.telephone from public.offre o where o.parent=u.id),
  'abonnement',(select a.statut||coalesce(' '||a.formule,'') from public.abonnements a where a.parent=u.id),'enfants',
  coalesce((select jsonb_agg(jsonb_build_object('id',e.id,'annee',e.annee,'dernier',(select max(j.jour) from public.jours j where j.enfant=e.id),
    'total',(select coalesce(sum(j.secondes),0) from public.jours j where j.enfant=e.id),
    's7',(select coalesce(sum(j.secondes),0) from public.jours j where j.enfant=e.id and j.jour>current_date-7),
    'e7',(select coalesce(sum(r.essais),0) from public.resultats r where r.enfant=e.id and r.jour>current_date-7),
    'r7',(select coalesce(sum(r.reussis),0) from public.resultats r where r.enfant=e.id and r.jour>current_date-7)) order by e.cree_le)
    from public.enfants e where e.parent=u.id),'[]')) order by u.created_at desc) from auth.users u),'[]'); end $$;
