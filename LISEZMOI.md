# Boutique G2L Services : le guide de Laetitia

Adresse de la boutique : **https://kedhard80-beep.github.io/g2l-boutique/**

## 1. Changer les produits et les prix (le plus simple : Google Sheets)

1. Ouvrez [Google Sheets](https://sheets.google.com) et créez une feuille vide.
2. Menu **Fichier > Importer > Importer**, puis choisissez le fichier `produits-modele.csv` de ce dossier. Vous avez maintenant un tableau avec tous les produits.
3. Modifiez ce que vous voulez :
   - **nom**, **prix** (chiffres seulement, par exemple 6500), **description**
   - **categorie** : `perles` ou `saveurs`
   - **badge** : un petit mot sur la photo (Nouveau, Best-seller…) ou vide
   - **actif** : écrivez `non` pour cacher un produit sans l'effacer
   - **details** : `Matières: perles de verre | Taille: 17 cm` (deux-points et barre verticale)
   - **id** : un mot court sans espace ni accent, différent pour chaque produit (ex. `bracelet-soleil`)
4. Menu **Fichier > Partager > Publier sur le Web**, choisissez la feuille, puis le format **Valeurs séparées par des virgules (.csv)**, et cliquez **Publier**. Copiez le lien obtenu.
5. Envoyez ce lien à Serge (ou collez-le dans `config.js`, ligne `googleSheetCsv`). À partir de là, **chaque changement dans le tableau apparaît sur la boutique en quelques minutes**, sans rien d'autre à faire.

## 2. Mettre vos vraies photos

- Prenez la photo à la lumière du jour, sur un fond clair, en carré.
- Ajoutez-la dans le dossier `img` du site (sur GitHub : **Add file > Upload files**).
- Dans le tableau, colonne **photo**, écrivez `img/nom-de-la-photo.jpg`.
- Les photos actuelles sont des photos d'illustration à remplacer.
- Le plus simple pour les bijoux : envoyer une photo par bijou à Serge, nommée comme le produit (par exemple `b-aurore.jpg`) ; elle remplace l'ancienne sans rien changer d'autre.
- Les prix des marinades (3 500 FCFA) sont provisoires : corrigez la colonne **prix**.

## 3. Votre numéro WhatsApp, vos réseaux, vos avis

Dans le fichier `config.js` (sur GitHub, ouvrez-le puis cliquez sur le crayon) :
- `whatsapp: "2250700000000"` : votre numéro avec l'indicatif du pays, sans + ni espace. Toutes les commandes arrivent sur ce numéro.
- `instagram` et `facebook` : l'adresse de vos pages.
- `avis` : recopiez les vrais avis reçus de vos clientes, par exemple `{ nom: "Awa", note: 5, texte: "Magnifique !" },`
- `livraison`, `remiseCoffret`, `remiseParrainage`, `fidelite` : vos frais et vos remises.

## 4. Ce que la boutique sait faire

- **Commande en un geste** : le panier ouvre WhatsApp avec la commande déjà écrite, il suffit d'appuyer sur Envoyer.
- **Partage de chaque produit** sur WhatsApp, Facebook, Instagram (depuis le téléphone) ou par lien.
- **Coffret sur mesure** : la cliente choisit une saveur, des épices, un bijou, un prénom et le message de la carte, avec une remise.
- **Quiz cadeau** : trois questions pour trouver le bon bracelet et la bonne saveur.
- **Parrainage** : chaque cliente crée son lien ; son amie a une remise et vous voyez qui l'a envoyée dans le message WhatsApp.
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

Chaque bracelet composé par une cliente a son propre prix, calculé perle par perle :
**montage + chaque perle (selon la matière, la taille et la couleur) + lettres, intercalaires, breloque, fermeture et motif.**
La cliente voit le prix et son détail en direct, et le détail arrive avec la commande sur WhatsApp.

Pour changer un prix : ouvrez `config.js` sur GitHub, cliquez sur le crayon ✏️, changez le chiffre dans le bloc `atelier`, puis **Commit changes**. Le site se met à jour en une minute.

Exemples :
- une perle facettée de 8 mm coûte 80 FCFA → changez `facette: 80` ;
- une perle en pierre naturelle coûte 200 FCFA → `pierre: 200` ;
- les perles dorées coûtent 60 FCFA de plus → `"Doré": 60` ;
- le montage d'un double tour coûte 3 000 FCFA → `double: 3000` ;
- le fil ciré coûte 400 FCFA → `cire: 400` ; le fermoir aimanté 1 200 FCFA → `aimante: 1200`.

Les prix actuels sont des exemples : à remplacer par les vrais tarifs de Laetitia.

### Le fil et le fermoir

La cliente choisit le fil (élastique transparent, ciré en coton, nylon tressé, câblé acier, mémoire de forme) puis un fermoir compatible :
- fil élastique ou à mémoire de forme : sans fermoir ;
- fil ciré : nœud coulissant ajustable ou mousqueton ;
- fil nylon ou câblé : mousqueton ou fermoir aimanté.

### Les photos des perles de l'atelier

Les perles de l'atelier sont de vraies photos (dossier `img/perles/`) colorées automatiquement selon la couleur choisie : `facette.png`, `mat.png`, `pierre.png`, `nacre.png`.
Pour utiliser les photos de Laetitia : une photo de perle blanche ou claire, bien ronde, en gros plan, recadrée en carré ; remplacez le fichier du même nom.

Photos d'origine (Unsplash, licence libre) : cristal facetté `photo-1600119612651`, sphère blanche `photo-1604065619075`, sphère de pierre `photo-1661120830843`, perle `photo-1611444111920`.

## La galerie de perles et de breloques de l'atelier

Toutes les perles en photo (bouton « Voir toutes les perles ») et toutes les breloques sont dans **un seul fichier : `atelier-catalogue.json`**. On peut le modifier sur GitHub avec le crayon, sans toucher au reste.

Pour ajouter une de vos perles :
1. Prenez la perle en photo de près, en plein jour, sur un fond blanc, bien nette.
2. Recadrez la photo en carré autour de la perle, puis déposez-la dans le dossier `img/perles/cat/` (bouton « Add file » puis « Upload files » sur GitHub). Nom sans espace ni accent, par exemple `perle-verte.jpg`.
3. Dans `atelier-catalogue.json`, copiez un bloc de perle et changez : `id` (même nom que la photo, sans l'extension), `nom`, `matiere` (pierre, cristal, verre, africaine, bois ou nacre), `taille`, `prix` (en FCFA pour UNE perle) et `photo` (chemin de la photo). `couleur` sert de secours si la photo ne charge pas.
4. Pour retirer une perle, supprimez son bloc.

Les breloques se gèrent de la même façon dans la partie `breloques` (photos dans `img/breloques/`, de préférence détourées sur fond transparent en PNG ; `ratio` = hauteur ÷ largeur de la photo).

Délais : les formules Standard, Rapide et Express (jours et supplément en %) se changent dans `config.js`, bloc `atelier` puis `delai`. Ce sont des exemples à confirmer.

Photos actuelles : photos d'illustration libres de droits (Unsplash), à remplacer par vos propres perles dès que possible. Il manque encore de vraies photos pour : breloques lune, croix, main de Fatma et initiale ; perles métal or et argent.

Mode atelier avancé : dans l'étape « Le motif », la cliente peut composer son enfilage bloc par bloc (par exemple 4 œil de tigre, puis 2 améthystes…). L'ordre exact part dans le message WhatsApp.
