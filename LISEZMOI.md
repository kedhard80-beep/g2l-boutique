# Boutique G2L Services : le guide de Dame Gahuidi

Adresse de la boutique : **https://kedhard80-beep.github.io/g2l-boutique/**

## 0. Où modifier quoi (résumé)

| Je veux changer… | Où | Délai avant que ça apparaisse |
|---|---|---|
| Un produit de la boutique : nom, prix, description, photo, ajouter ou cacher un produit | **Le Google Sheet des produits** (une fois branché, voir 1) ; en attendant le fichier `products.json` sur GitHub | 1 à 5 minutes |
| Une perle, une breloque de l'atelier (nom, prix, photo) | Fichier `atelier-catalogue.json` sur GitHub | environ 1 minute |
| Les tarifs de l'atelier : montage, fil, fermoir, lettres, délais Standard / Rapide / Express | Fichier `config.js` sur GitHub, bloc `atelier` | environ 1 minute |
| Numéro WhatsApp, frais de livraison, remises, avis clients | Fichier `config.js` sur GitHub | environ 1 minute |
| Les textes de la page d'accueil (titres, phrases d'accroche, bannière) | Pas encore modifiable seul : demander à Serge | |
| Les modèles de bracelet de l'atelier (les 12 modèles) | Pas modifiable seul : demander à Serge | |

**Ce qui est branché aujourd'hui (honnêtement) :** rien n'est encore relié à un Google Sheet. La boutique lit le fichier `products.json`. Le branchement est prêt dans le site : il suffit de créer le Sheet et de coller son lien une fois (étapes ci-dessous). Si le téléphone affiche encore l'ancienne version, fermer et rouvrir la page.

Modifier un fichier sur GitHub : ouvrir https://github.com/kedhard80-beep/g2l-boutique, cliquer sur le fichier, puis sur le crayon ✏️, changer le texte **entre guillemets** seulement, puis bouton vert **Commit changes**. Ne pas effacer les virgules, les guillemets ni les accolades.

## 1. Les produits de la boutique : le Google Sheet

### À faire une seule fois
1. Ouvrez [Google Sheets](https://sheets.google.com) et créez une feuille vide.
2. Menu **Fichier > Importer > Importer**, choisissez le fichier `produits-modele.csv` (il contient déjà les 16 produits actuels) et **Remplacer la feuille**.
3. Menu **Fichier > Partager > Publier sur le Web**, choisissez la feuille, le format **Valeurs séparées par des virgules (.csv)**, puis **Publier**. Copiez le lien.
4. Envoyez ce lien à Serge : il est collé une seule fois dans `config.js` (ligne `googleSheetCsv`). C'est tout.

### Ensuite, au quotidien
Une ligne = un produit. Modifiez directement les cases :
- **nom**, **prix** (chiffres seulement, ex. 6500), **description** ; **nom_en** et **description_en** pour l'anglais (facultatif) ;
- **categorie** : `perles` (bijoux et accessoires) ou `saveurs` (marinades et épices) ;
- **type** : le petit mot au-dessus du nom (Bracelet, Marinade, Épices…) ;
- **badge** : un mot sur la photo (Nouveau, Best-seller…) ou vide ;
- **details** : `Matières: perles de verre | Taille: 17 cm` (deux-points et barre verticale) ;
- **actif** : `non` pour cacher un produit sans l'effacer ;
- **id** : un mot court sans espace ni accent, différent pour chaque produit (ex. `bracelet-soleil`). Ne plus le changer ensuite.

**Ajouter un produit** : copier une ligne existante, la coller en dessous, et changer l'id, le nom, le prix, la photo.
Sur l'accueil, les produits dont le nom contient « grillade » ou « braisé » vont dans la ligne « Grillades et braisés ».

## 2. Les photos : le plus simple avec Google Drive

1. Prenez la photo en plein jour, sur un fond clair, en carré si possible.
2. Mettez-la dans un dossier Google Drive (par exemple « Photos boutique »).
3. Clic droit sur la photo > **Partager** > Accès général : **Tous les utilisateurs disposant du lien** > **Copier le lien**.
4. Collez ce lien dans la colonne **photo** du tableau. Le site le transforme tout seul en image.

Autre possibilité : déposer la photo dans le dossier `img` sur GitHub (**Add file > Upload files**) et écrire `img/nom-de-la-photo.jpg` dans la colonne photo.
Colonne **idees** : une ou plusieurs images « Idées de préparation » affichées dans la fiche, sous la photo du produit (plusieurs liens séparés par une barre verticale `|`). Les affiches de Dame Gahuidi pour chaque rayon s'affichent en bas du rayon, dans « En cuisine » (dossier `img/dg/`).
Pour les marinades, la photo principale (colonne **photo**) est le **bocal** ; la photo du plat va dans la colonne **suggestion** et s'affiche sur la fiche comme « Suggestion de présentation ».
Les photos actuelles (bocaux, épices, poudres) sont de vraies photos libres de droits (Unsplash) en attendant celles de Dame Gahuidi. Le rayon Cubes naturels n'a pas encore de photo (emplacement « Photo à venir »).

Réglages dans `config.js` : `atelierActif: false` met l'atelier et tout ce qui concerne les perles en sourdine ; `true` fait tout revenir. `vendeuse` = le nom affiché (Dame Gahuidi).
Les photos actuelles des produits sont des photos d'illustration à remplacer. Les prix des marinades (3 500 FCFA) sont provisoires.

## 3. Votre numéro WhatsApp, vos réseaux, vos avis

Dans le fichier `config.js` (sur GitHub, ouvrez-le puis cliquez sur le crayon) :
- `whatsapp: "2250700000000"` : votre numéro avec l'indicatif du pays, sans + ni espace. Toutes les commandes arrivent sur ce numéro.
- `instagram` et `facebook` : l'adresse de vos pages.
- `avis` : recopiez les vrais avis reçus de vos clients, par exemple `{ nom: "Awa", note: 5, texte: "Magnifique !" },`
- `livraison`, `remiseCoffret`, `remiseParrainage`, `fidelite` : vos frais et vos remises.

## 4. Ce que la boutique sait faire

- **Commande en un geste** : le panier ouvre WhatsApp avec la commande déjà écrite, il suffit d'appuyer sur Envoyer.
- **Partage de chaque produit** sur WhatsApp, Facebook, Instagram (depuis le téléphone) ou par lien.
- **Coffret sur mesure** : le client choisit une saveur, des épices, un bijou, un prénom et le message de la carte, avec une remise.
- **Quiz cadeau** : trois questions pour trouver le bon bracelet et la bonne saveur.
- **Parrainage** : chaque client crée son lien ; la personne invitée a une remise et vous voyez qui l'a envoyée dans le message WhatsApp.
- **Carte fidélité** à tampons, **favoris**, **recherche**, **français / anglais**.
- **Appli installable** sur le téléphone (bouton « Installer l'appli » ou « Ajouter à l'écran d'accueil ») et consultation hors connexion.
- **Bon aperçu** quand on partage le lien (image et texte de la marque).

## 5. Plus tard : un nom de domaine (ex. g2lservices.com)

1. Achetez le nom chez un registraire (OVH, Namecheap, Gandi…), environ 10 à 15 € par an.
2. Chez le registraire, ajoutez un enregistrement **CNAME** : `www` → `kedhard80-beep.github.io`
   (et pour le domaine sans www, quatre enregistrements **A** vers `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`).
3. Sur GitHub : **Settings > Pages > Custom domain**, écrivez `www.votredomaine.com`, enregistrez, puis cochez **Enforce HTTPS** quand c'est proposé.
4. Remplacez l'ancienne adresse dans `index.html` (lignes `canonical` et `og:`) par la nouvelle.


## Les prix de l'atelier « Conçois ton bracelet »

Chaque bracelet composé par un client a son propre prix, calculé perle par perle :
**montage + chaque perle (selon la matière, la taille et la couleur) + lettres, intercalaires, breloque, fermeture et motif.**
Le client voit le prix et son détail en direct, et le détail arrive avec la commande sur WhatsApp.

Pour changer un prix : ouvrez `config.js` sur GitHub, cliquez sur le crayon ✏️, changez le chiffre dans le bloc `atelier`, puis **Commit changes**. Le site se met à jour en une minute.

Exemples :
- une perle facettée de 8 mm coûte 80 FCFA → changez `facette: 80` ;
- une perle en pierre naturelle coûte 200 FCFA → `pierre: 200` ;
- les perles dorées coûtent 60 FCFA de plus → `"Doré": 60` ;
- le montage d'un double tour coûte 3 000 FCFA → `double: 3000` ;
- le fil ciré coûte 400 FCFA → `cire: 400` ; le fermoir aimanté 1 200 FCFA → `aimante: 1200`.

Les prix actuels sont des exemples : à remplacer par les vrais tarifs de Dame Gahuidi.

### Le fil et le fermoir

Le client choisit le fil (élastique transparent, ciré en coton, nylon tressé, câblé acier, mémoire de forme) puis un fermoir compatible :
- fil élastique ou à mémoire de forme : sans fermoir ;
- fil ciré : nœud coulissant ajustable ou mousqueton ;
- fil nylon ou câblé : mousqueton ou fermoir aimanté.

### Les photos des perles de l'atelier

Les perles de l'atelier sont de vraies photos (dossier `img/perles/`) colorées automatiquement selon la couleur choisie : `facette.png`, `mat.png`, `pierre.png`, `nacre.png`.
Pour utiliser les photos de Dame Gahuidi : une photo de perle blanche ou claire, bien ronde, en gros plan, recadrée en carré ; remplacez le fichier du même nom.

Photos d'origine (Unsplash, licence libre) : cristal facetté `photo-1600119612651`, sphère blanche `photo-1604065619075`, sphère de pierre `photo-1661120830843`, perle `photo-1611444111920`.

## La galerie de perles et de breloques de l'atelier

Toutes les perles en photo (bouton « Voir toutes les perles ») et toutes les breloques sont dans **un seul fichier : `atelier-catalogue.json`**. On peut le modifier sur GitHub avec le crayon, sans toucher au reste.

Pour ajouter une de vos perles :
1. Prenez la perle en photo de près, en plein jour, sur un fond blanc, bien nette.
2. Recadrez la photo en carré autour de la perle. Puis, au choix : déposez-la dans le dossier `img/perles/cat/` sur GitHub (« Add file » puis « Upload files », nom sans espace ni accent, par exemple `perle-verte.jpg`), ou mettez-la sur Google Drive en partage « Tous les utilisateurs disposant du lien » et gardez le lien.
3. Dans `atelier-catalogue.json`, copiez un bloc de perle et changez : `id` (même nom que la photo, sans l'extension), `nom`, `matiere` (pierre, cristal, verre, africaine, bois ou nacre), `taille`, `prix` (en FCFA pour UNE perle) et `photo` (chemin de la photo, ou lien Google Drive). `couleur` sert de secours si la photo ne charge pas.
4. Pour retirer une perle, supprimez son bloc.

Les breloques se gèrent de la même façon dans la partie `breloques` (photos dans `img/breloques/`, de préférence détourées sur fond transparent en PNG ; `ratio` = hauteur ÷ largeur de la photo).

Délais : les formules Standard, Rapide et Express (jours et supplément en %) se changent dans `config.js`, bloc `atelier` puis `delai`. Ce sont des exemples à confirmer.

Photos actuelles : photos d'illustration libres de droits (Unsplash), à remplacer par vos propres perles dès que possible. Il manque encore de vraies photos pour : breloques lune, croix, main de Fatma et initiale ; perles métal or et argent.

Mode atelier avancé : dans l'étape « Le motif », le client peut composer son enfilage bloc par bloc (par exemple 4 œil de tigre, puis 2 améthystes…). L'ordre exact part dans le message WhatsApp.

Prix du mode « Ma séquence » : dans `config.js`, ligne `sequence`. `conception: 10` = +10 % dès que le client utilise ce mode. `paliers: [[30, 5], [50, 10], [80, 15]]` = +5 % au-delà de 30 perles, +10 % au-delà de 50, +15 % au-delà de 80 (seul le palier le plus haut compte). Ces suppléments s'affichent dans le détail du prix et dans le message WhatsApp ; le délai Rapide/Express s'ajoute ensuite.

## Prix de l'atelier : ce que voit le client, et les perles achetées par lot

- Le client voit **seulement le prix total**, qui change à chaque choix. Les prix de chaque perle, breloque, fil, fermoir, lettre et délai ne sont plus affichés, ni dans l'atelier ni dans le message WhatsApp (réglage `atelierPrixDetail: false` dans `config.js` ; `true` les ré-affiche).
- Perles achetées par lot : dans `atelier-catalogue.json`, pour une perle, ajoutez `"lot_prix": 3000, "lot_nb": 20` (prix payé pour le lot, nombre de perles dans le lot). Le prix d'une perle est alors calculé tout seul : 3000 ÷ 20 × `coefLot` (dans `config.js`, bloc `atelier`). Avec `coefLot: 2`, cela donne 300 FCFA la perle. Sans `lot_prix`, c'est le champ `prix` qui compte. Même chose pour les breloques.
- Donnez à Serge le prix de chaque lot quand vous achetez : il suffit de remplir ces deux chiffres.
