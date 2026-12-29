# AgencePilot 3.9 — version indépendante

Logiciel de gestion d'agence : clients, dossiers, tâches, contacts, publicités,
prix des services, paiements et dépenses, plusieurs monnaies, équipe, espaces séparés.

## Hébergement

Site publié sur https://0xmob-net.github.io/agencepilot/ (branche main, racine du dépôt).
La version compilée se trouve à la racine du dépôt et le code source complet
dans agencepilot-source.zip. Les dossiers privés restent dans Supabase. Ne jamais
placer de secret, sauvegarde de dossiers ou données clients dans le dépôt public.

## Connexion et premier compte

Dans le [nouveau projet Supabase AgencePilot](https://supabase.com/dashboard/project/bupgacrozfsnecjexnrf):
- Authentication > URL Configuration : définir Site URL sur
  `https://0xmob-net.github.io/agencepilot/` et ajouter cette même adresse aux Redirect URLs.
- Authentication > Sign In / Providers > Email : garder **Confirm email activé**.
  La confirmation d'adresse est indispensable pour empêcher une personne de prétendre
  être un membre de l'agence. Ne jamais désactiver cette protection si les inscriptions
  publiques sont permises.
- Le responsable approuvé dans la base peut créer son compte depuis le site et
  confirmer son adresse par e-mail. Pour une inscription sans e-mail automatique,
  le responsable doit créer manuellement un compte dans Authentication > Users >
  Add user > Create new user, avec une adresse vérifiée par lui, et ne pas ouvrir
  d'inscriptions non vérifiées. Il choisit lui-même son mot de passe.
- Une fois connecté, créer l'espace « Passerelle Études » ou le nom souhaité.
- Pour chaque collaborateur, créer son compte de connexion de façon vérifiée, puis
  l'ajouter dans Paramètres de l'agence avec la même adresse e-mail et le rôle voulu.
  Seuls les comptes propriétaires autorisés dans la table serveur peuvent créer
  une nouvelle agence. Le compte d'une personne non autorisée n'accède à aucun dossier.

## Importer les dossiers de la V3 ChatGPT si nécessaire
1. Dans l'ancienne application, Paramètres > Télécharger la sauvegarde.
2. Dans le nouvel espace vide : Paramètres > Importer une ancienne sauvegarde.
3. Vérifier les dossiers, les prix, les paiements et les accès de l'équipe.
4. Supprimer la copie locale de la sauvegarde lorsqu'elle n'est plus nécessaire
   ou la conserver dans un emplacement protégé, jamais dans le dépôt GitHub.

L'ancien site et sa base ne sont pas supprimés, et les données ne sont pas
automatiquement transférées.

## Développement et mises à jour

Node.js 22.13+ (Node 24 recommandé).
```bash
npm ci
npm test
npm run release
```

Le résultat compilé se trouve dans docs/. Lancer `bash publier.sh`
pour publier le contenu compilé et une archive à jour du code source
sur la branche main du dépôt existant, sans modifier la base.
`npm run dev` utilise la base de production par défaut ; utiliser un projet
de test et .env.local pour les essais de saisie.

Pour déplacer la base, créer un projet dédié, exécuter le SQL dans
`supabase/migrations/`, déployer la fonction `agencepilot` avec la CLI Supabase
officielle (ou via le connecteur), autoriser uniquement les comptes propriétaires
vérifiés dans `agencepilot_owner_access`, puis changer les paramètres publics.
L'authentification JWT est vérifiée par le code de la fonction sur chaque demande.

## Reçus de paiement (3.2)
- Dans une fiche client ou Finances, enregistrez un paiement reçu (service de
  l'agence ou fonds confiés pour les frais du client). Le reçu s'ouvre après
  confirmation de l'enregistrement par le serveur.
- Dans Finances > Reçus, ou l'historique du client, le bouton Reçu permet de
  retrouver le document. Il reprend le paiement enregistré, avec une référence
  stable, le nom de l'agence et du client, le montant, le motif, la date et le mode.
- PDF + WhatsApp télécharge le PDF et ouvre la conversation du numéro choisi
  avec un message préparé ; joindre le PDF puis confirmer l'envoi. Le partage
  de fichier du téléphone est également disponible si le navigateur le permet.
- Le PDF est fabriqué localement, sans URL publique ni fichier stocké en ligne.
  Aucun reçu n'est émis pour une dépense, un remboursement ou un paiement
  effectué directement auprès d'un organisme tiers.
- La direction et le propriétaire ont seuls accès aux reçus, comme aux finances.
  Le registre de paiements est la source de vérité : une correction produit un
  reçu corrigé de même référence, sans archive indépendante des anciennes versions.
  Conservez les PDF déjà remis et prévenez le client en cas de correction.

## Installation sur téléphone
Ouvrir l'adresse publiée dans Chrome Android puis menu > Installer l'application
ou Ajouter à l'écran d'accueil. Sur iPhone : Safari > Partager > Sur l'écran d'accueil.
Aucune publication Play Store nécessaire. Une connexion Internet reste nécessaire ;
aucun dossier client n'est mis en cache par le service worker.

## Limites de cette version
Les paiements sont seulement enregistrés dans le registre ; l'application ne
transfère pas d'argent. Les fichiers de sauvegarde ne sont pas chiffrés par
l'application. Les tests de logique sont effectués sur données fictives et les
autorisations SQL ont été vérifiées ; le premier accès réel et la restauration
doivent être vérifiés avec le propriétaire avant d'utiliser des données sensibles.

## Nouveautés 3.3
- Finances et fiche client : devis et factures simples en PDF, enregistrés séparément des encaissements. Les documents sont conservés et peuvent être annulés. Le modèle doit être adapté aux mentions réglementaires applicables à votre agence. Le logo actuel est utilisé lors du téléchargement.
- Finances et fiche client : planifier jusqu'à 12 tranches sur un prix existant. Les paiements liés au prix diminuent automatiquement les tranches les plus anciennes. Si le prix ou la monnaie change, les échéances sont effacées et doivent être replanifiées. L'argent à recevoir plus tard n'est pas rappelé avant d'être dû.
- À faire : rendez-vous, éléments manquants de la liste de chaque procédure, échéances de paiement des 7 prochains jours. WhatsApp ouvre un message prérempli : l'agent vérifie le destinataire et confirme l'envoi.
- Paramètres : logo et coordonnées sur les documents, historique des 200 dernières modifications depuis la mise à jour. La direction peut aussi voir cet historique dans Finances.
- Actualisation en arrière-plan sur l'accueil toutes les 30 secondes lorsque l'onglet est visible, sans écraser un formulaire en cours. Les conflits d'enregistrement restent protégés par le numéro de version.
- Pas de stockage des fichiers de passeport ni d'espace client ou de WhatsApp automatique dans cette version.

## Correctif 3.3.1
Reçus simplifiés : montant payé, client, date, service, mode, référence et identité de l’agence. Les fonds destinés aux frais du dossier restent clairement identifiés. Les devis et factures sont des documents distincts du reçu. Aucun changement de base de données.

## Version 3.4 — vitrine publique
La vitrine de Balde & Co Travel est accessible à l'adresse `voyages.html`, sans compte. Elle présente Passerelle Études, les services, les destinations et les contacts WhatsApp. Le bouton « Espace agence » ouvre l'outil de gestion, toujours protégé par connexion. Les informations de la vitrine sont éditables dans `public/voyages.html` ; elles sont statiques, indépendantes de la base, et ne publient aucune donnée des espaces de gestion. Les photos sont des illustrations issues des supports de communication de l'agence. Les tarifs et calendriers susceptibles de changer ne sont pas publiés. Aucun changement de base de données.

## 3.5 — Vitrines indépendantes
Dans le menu « Vitrine publique », le propriétaire ou la direction peut modifier le nom commercial, le slogan, les coordonnées, le thème, la photo d’accueil, les services, destinations, tarifs et annonces. Chaque rubrique peut être masquée, réordonnée ou mise en avant. « Enregistrer le brouillon » n’altère pas la publication ; « Publier » remplace le contenu public ; « Retirer du site » conserve le brouillon.
Chaque espace dispose d’un lien distinct, accessible sans compte. Les vitrines ne sont pas un accès aux dossiers clients. La page affiche uniquement les données éditoriales publiées et contacte Supabase avec sa clé publique.
Migration : `supabase/migrations/20261226000100_vitrines.sql` (RLS, séparation brouillon/public, contrôle propriétaire/direction, édition concurrente). Les nouvelles agences démarrent vides. Les tests de navigateur utilisent exclusivement des données fictives.
Les photos sont choisies parmi les illustrations disponibles ; pas encore de téléversement personnalisé.

### V3.6 – Vitrine commerciale

Nouvelle présentation responsive : destinations en premier, appels au contact, cartes de tarifs avec échéances distinctes, actualités et questions fréquentes. Pour ajouter une question, créer une actualité dont le titre se termine par « ? », sans tarif ni date et non mise en avant. Une ligne `Source : https://…` dans une description devient un lien externe HTTPS. Les informations de chaque agence restent modifiables depuis son espace ; aucune donnée d’agence non publiée ne figure dans les sources.

## Nouveautés 3.7 — vitrine commerciale
- Destinations illustrées, descriptions à listes (une ligne précédée de « - »),
  dates séparées et frais versés aux organismes distingués du prix de l’agence.
- Photos/affiches : choisissez une illustration fournie ou importez une image
  PNG, JPEG ou WebP. Compression en WebP/JPEG, 1600 px, 2 Mo maximum.
  Le bucket `agencepilot-vitrine-media` ne contient que des médias publicitaires :
  tout fichier importé est accessible à qui connaît son URL, même avant la
  publication. Ne pas importer de pièces de dossier ou de photos privées.
  Le retrait d'une rubrique retire son affichage, pas le fichier public stocké.
  Les propriétaires et administrateurs vérifiés ne peuvent importer que dans
  le dossier de leur propre agence. Aucune clé secrète côté client.
- L'accès à la gestion n'apparaît plus comme un lien public. Cinq clics successifs
  sur le nom de l'agence dans le pied de page ouvrent l'espace de connexion.
  Le lien direct gestion.html reste utilisable. Ce raccourci ne remplace jamais
  l'authentification ni les contrôles d'accès.
- Les illustrations de destinations générées sont représentatives, non des
  photographies certifiées d'établissements partenaires.
- Les textes spécifiques, photos, échéances et tarifs sont éditables ; les
  libellés de navigation et boutons restent communs à toutes les agences.

### V3.8 — Accueil public et voyages
- Le lien principal ouvre la vitrine sans compte ; l'ancienne adresse voyages.html reste utilisable.
- La gestion et la PWA installée ouvrent gestion.html. Le bouton Voir la vitrine ouvre un autre onglet et conserve la session.
- Rubriques Voyages et tourisme et Billets d’avion modifiables depuis Vitrine publique. Les offres de vols sont renseignées par l'agence (prix, trajet, dates, conditions, photo) ; aucune émission automatique ni disponibilité temps réel.
- Les informations publiques sont distinctes des dossiers clients et des finances. Aucune migration nécessaire.

### V3.9 — Vitrine compacte et billets

Navigation courte, photo moins haute, cartes et tarifs resserrés, mise en page téléphone. La rubrique Billets permet de créer une offre avec trajet, compagnie, bagages, prix, dates et conditions, puis de la publier ou de la masquer.

### V3.10 — Vitrine, échéances et devis de vol

- Les actualités visibles avec dates et « Mettre en avant » alimentent un bandeau cliquable en haut de page (4 maximum).
- Photos de Dubaï, Doha et Shanghai disponibles dans le choix d'images de chaque agence ; illustrations générées, non photographies contractuelles.
- Cartes alignées, navigation et contenus adaptés aux petits écrans. Le formulaire de devis prépare une demande sur WhatsApp sans encaisser ni réserver un vol.

### V3.11 — Prix alignés et vitrine compacte

Les montants des cartes d’une même ligne utilisent des lignes de grille partagées. Sur téléphone, chaque carte prend uniquement la place de son contenu. Les photos et encadrés restent lisibles.

### V3.12 — Vitrine et marketing
Dans Vitrine publique → Marketing : points forts, formulaire WhatsApp, bandeau, témoignages autorisés, Facebook, référencement, statistiques agrégées. Date de fin pour annonces et billets (jour UTC inclus). Les compteurs ne représentent pas des visiteurs uniques ou ventes ; aucun identifiant, cookie ou contenu de message n’est envoyé aux compteurs. Les aperçus des réseaux qui ignorent JavaScript peuvent garder les métadonnées statiques du site principal. Appliquer la migration 20261227233000 avant publication.

### V3.13 — vitrine simplifiée
- Le formulaire de devis de vol est indépendant de la liste des billets disponibles. L'agence peut modifier son texte et le désactiver dans Vitrine publique → Billets d’avion. Aucun billet fictif n’est nécessaire : l'espace d'offres public n'apparaît qu'à partir d'une offre bien réelle.
- Les cartes d'études restent sur une grille éditoriale cohérente lorsque quatre destinations sont affichées. Les services et les formulaires restent adaptés aux petits écrans.
- La rubrique de devis utilise un élément réservé `billets-devis` dans le modèle existant ; il n'est pas compté dans les billets et les autres données de l'agence ne sont pas modifiées.

### V3.14 — Catalogue évolutif
- Pas de plafond de 60 éléments : ajouter des destinations et billets depuis chaque rubrique. Recherche et pages de 20 dans l’administration, affichage progressif de 8 cartes sur la vitrine.
- Lien « Autre destination » dans les études et voyages, formulaire WhatsApp prérempli. Les boutons et libellés de navigation restent communs.
- Les frais de l’agence sont séparés des autres coûts du projet. Les actualités et questions restent éditables.
- Appliquer la migration `20261228035000_agencepilot_catalogue.sql` avant mise en production. Une garde de taille de 5 Mo par vitrine protège la base ; au-delà, un catalogue en tables dédiées sera préférable.

### V3.15 — Accès à la gestion
- Trois clics rapprochés sur le nom de l’agence dans l’en-tête ouvrent gestion.html. Un ou deux clics conservent la navigation vers l’accueil. Le pied de page ne sert plus de raccourci.
- La connexion et les contrôles d’accès restent obligatoires ; ce raccourci ne constitue pas un contrôle de sécurité.
- Présentation plus internationale ; les informations spécifiques au départ ou aux formalités et les coordonnées restent modifiables depuis la vitrine.

### V3.16 — Vitrine commune et navigation
- Balde & Co Travel et Passerelle Études utilisent le même catalogue public, sans fusionner leurs clients, finances ni équipes.
- L’édition commune reste réservée aux comptes disposant des droits de gestion de la vitrine principale ; chaque autre agence garde son site indépendant.
- L’espace actif est visible dans l’en-tête et mémorisé par compte sur l’appareil ; accès direct au changement d’espace sur mobile.
- Si une vitrine n’est pas publiée, le responsable est dirigé vers son éditeur. Un contrôle signale les coordonnées déjà utilisées avant de créer un client.
