# Les e-mails envoyés par Supabase

À coller dans Supabase → Authentication → Emails → Templates (onglet « Templates »).

| Modèle Supabase | Objet | Fichier |
| --- | --- | --- |
| Confirm sign up | Confirme ton adresse · L'Archipel des Lumis | confirmation.html |
| Reset password | Ton nouveau mot de passe · L'Archipel des Lumis | mot-de-passe.html |
| Change email address | Confirme ta nouvelle adresse · L'Archipel des Lumis | changement-adresse.html |

`{{ .ConfirmationURL }}` est remplacé par Supabase. Le logo vient de `accueil/logo-email.png` (en ligne sur le site).
Expéditeur et nom d'expéditeur : Authentication → Emails → SMTP Settings (serveur d'envoi à soi, voir la conversation du 28 déc.).
