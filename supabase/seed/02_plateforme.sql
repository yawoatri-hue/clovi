-- Réglages de la plateforme et formules (valeurs du prototype en attendant la décision, spec §11.3)
insert into public.reglages_plateforme (id, duree_essai_jours, delai_suspension_jours, entreprise_nom, entreprise_pays, entreprise_ville, facture_prefixe, facture_mention)
values (1, 30, 15, 'Clovi', 'TG', 'Lomé', 'FAC', 'Merci pour votre confiance.')
on conflict (id) do nothing;

insert into public.formules (id, nom, eleves_min, eleves_max, prix_mensuel, ordre) values
  ('00000000-0000-4000-a000-000000000001', 'Essentiel', 0, 200, 15000, 1),
  ('00000000-0000-4000-a000-000000000002', 'Croissance', 201, 500, 30000, 2),
  ('00000000-0000-4000-a000-000000000003', 'Pro', 501, 1000, 50000, 3),
  ('00000000-0000-4000-a000-000000000004', 'Sur mesure', 1001, null, null, 4)
on conflict (id) do nothing;
