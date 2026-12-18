-- Clovi : vues calculées (spec §2.9, règles 3.7 à 3.9). Elles respectent la RLS de l'utilisateur (security_invoker).

create or replace function public.aujourdhui(p_ecole uuid) returns date
language sql stable security definer set search_path = public as $$
  select (now() at time zone fuseau)::date from ecoles where id = p_ecole
$$;

create or replace view public.v_echeances with (security_invoker = true) as
select e.*,
  case
    when e.annulee then 'annulee'
    when e.reste_du = 0 then 'payee'
    when exists (select 1 from affectations a join paiements p on p.id = a.paiement_id
                 where a.echeance_id = e.id and p.statut in ('en_attente', 'a_verifier')) then 'en_attente'
    when e.date_echeance < public.aujourdhui(e.ecole_id) then 'en_retard'
    when e.montant_paye > 0 then 'partiellement_payee'
    when e.date_echeance = public.aujourdhui(e.ecole_id) then 'due'
    else 'a_venir'
  end as statut
from public.echeances e;

create or replace view public.v_eleves with (security_invoker = true) as
with ech as (
  select ve.eleve_id,
    sum(ve.montant_du) filter (where not ve.annulee) as montant_annee,
    sum(ve.montant_paye) filter (where not ve.annulee) as paye,
    sum(ve.reste_du) filter (where not ve.annulee and ve.date_echeance <= public.aujourdhui(ve.ecole_id)) as du_a_ce_jour,
    sum(ve.reste_du) filter (where not ve.annulee) as reste_du,
    bool_or(ve.statut = 'en_retard') as a_retard,
    bool_or(ve.statut = 'partiellement_payee') as a_partiel,
    bool_or(ve.statut = 'due') as a_due
  from public.v_echeances ve
  join public.annees_scolaires an on an.id = ve.annee_id and an.statut = 'ouverte'
  group by ve.eleve_id
)
select el.id, el.ecole_id, el.famille_id, el.prenom, el.nom, el.matricule, el.statut as statut_eleve, el.cree_le,
  i.classe_id, c.nom as classe_nom, c.cycle_id,
  ct.id as contact_id, ct.civilite, ct.prenom as contact_prenom, ct.nom as contact_nom, ct.whatsapp, ct.email,
  coalesce(ech.montant_annee, 0) as montant_annee,
  coalesce(ech.paye, 0) as paye,
  coalesce(ech.du_a_ce_jour, 0) as du_a_ce_jour,
  coalesce(ech.reste_du, 0) as reste_du,
  case
    when el.statut = 'archive' then 'archive'
    when ech.a_retard then 'en_retard'
    when ech.a_partiel then 'partiellement_payee'
    when ech.a_due then 'due'
    else 'a_jour'
  end as statut,
  (el.famille_id is null or ct.id is null or (ct.whatsapp is null and ct.email is null)) as sans_contact,
  coalesce(f.ne_plus_relancer or f.pause_sans_fin
           or (f.pause_du is not null and f.pause_du <= public.aujourdhui(el.ecole_id) and (f.pause_au is null or f.pause_au >= public.aujourdhui(el.ecole_id))), false) as en_pause
from public.eleves el
left join public.annees_scolaires an on an.ecole_id = el.ecole_id and an.statut = 'ouverte'
left join public.inscriptions i on i.eleve_id = el.id and i.annee_id = an.id
left join public.classes c on c.id = i.classe_id
left join public.familles f on f.id = el.famille_id
left join public.contacts ct on ct.famille_id = el.famille_id and ct.role = 'principal'
left join ech on ech.eleve_id = el.id;
