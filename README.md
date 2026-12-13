# Portfolio — Yassine Belabed

Portfolio personnel statique (React + Vite + Tailwind CSS), sans backend.

## Lancer en local

Prérequis : [Node.js](https://nodejs.org/) 20 ou plus récent.

```bash
npm install        # installe les dépendances (une seule fois)
npm run dev        # serveur de développement → http://localhost:5173
npm run build      # build de production dans dist/
npm run preview    # prévisualise le build de production
```

## Modifier le contenu

**Tout le contenu est dans `src/data/portfolio.js`** : profil, liens, formation, expérience,
projets, activités, compétences et certifications. Modifiez ce fichier, sauvegardez : le site
se met à jour sans toucher aux composants.

- **Ajouter un point / une technologie** : ajoutez une ligne dans le tableau `points` ou `tech` du projet.
- **Changer l'image de couverture d'un projet** : ajoutez `cover: 3` dans le projet
  (index à partir de 0 dans `images` ; par défaut la première image).
- **Changer de CV** : remplacez `public/CV_Yassine_Belabed.pdf` (même nom de fichier).
- **Changer la couleur d'accent** : variables `--accent` dans `src/index.css` (thème clair et sombre).

### Ajouter ou remplacer des captures d'écran

1. Déposez les captures dans le dossier source du projet (`agriPilot/`, `saffraFlix_photo/`, `Block_Chain/`).
   Elles sont classées par ordre alphabétique du nom de fichier.
2. Lancez `npm run images` : le script `scripts/optimize-images.mjs` les convertit en WebP
   (largeur max 1600 px) dans `public/images/<projet>/` sous les noms `<projet>-1.webp`, `<projet>-2.webp`…
   Les originaux ne sont pas modifiés. Le script régénère aussi la photo de profil, l'image
   Open Graph et copie le CV.
3. Dans `src/data/portfolio.js`, ajoutez/retirez une ligne de texte alternatif (`alt`) dans la liste
   `gallery('<projet>', [...])` : il faut **une ligne par image**, dans le même ordre.

Pour un nouveau projet : ajoutez son dossier dans l'objet `PROJECTS` du script, puis un objet
dans le tableau `projects` de `portfolio.js`.

### Structure

```
public/                    fichiers servis tels quels (images WebP, CV, favicon)
scripts/optimize-images.mjs conversion des images
src/data/portfolio.js      ← tout le contenu
src/components/            un composant par section (Navbar, Hero, About, Experience,
                           Projects + Lightbox, Activities, Skills, Certifications, Contact, Footer)
src/components/ui/         petits composants partagés (icônes, badge, section)
.github/workflows/deploy.yml déploiement GitHub Pages
```

## Mettre le code sur GitHub (prérequis aux deux déploiements)

1. Créez un dépôt vide sur GitHub, par exemple `portfolio` (sans README).
2. Dans le dossier du projet :

```bash
git init
git add .
git commit -m "Portfolio initial"
git branch -M main
git remote add origin https://github.com/yassine-belabed-eng/portfolio.git
git push -u origin main
```

> Les dossiers d'images originaux (`agriPilot/`, etc.) et `cv2 (10).pdf` seront aussi poussés.
> Si vous préférez ne pas les publier, ajoutez-les au `.gitignore` avant le `git add`
> (le site n'utilise que `public/`).

## Déployer sur GitHub Pages

Le workflow `.github/workflows/deploy.yml` construit et publie le site automatiquement à chaque
push sur `main`.

1. Sur GitHub, ouvrez le dépôt → **Settings** → **Pages**.
2. Dans **Build and deployment** → **Source**, choisissez **GitHub Actions**.
3. Poussez sur `main` (ou onglet **Actions** → « Déployer sur GitHub Pages » → **Run workflow**).
4. Après 1 à 2 minutes, le site est en ligne sur
   `https://yassine-belabed-eng.github.io/<nom-du-dépôt>/`.

Le workflow règle tout seul le sous-dossier (`BASE_PATH=/<nom-du-dépôt>/`) et l'URL publique
(`SITE_URL`) utilisée par l'aperçu LinkedIn.
Cas particulier : si le dépôt s'appelle `yassine-belabed-eng.github.io` ou si vous utilisez un
domaine personnalisé, remplacez dans le workflow `BASE_PATH` par `/` et `SITE_URL` par l'URL réelle.

## Déployer sur Vercel

1. Connectez-vous sur [vercel.com](https://vercel.com) avec votre compte GitHub.
2. **Add New…** → **Project** → importez le dépôt `portfolio`.
3. Vercel détecte **Vite** automatiquement ; vérifiez :
   - Build Command : `npm run build`
   - Output Directory : `dist`
   - aucune variable d'environnement n'est nécessaire.
4. Cliquez sur **Deploy**. Le site est en ligne sur `https://<projet>.vercel.app`, et chaque push
   sur `main` redéploie automatiquement.

Sur Vercel, l'URL publique utilisée par l'aperçu LinkedIn est déduite automatiquement
(variable `VERCEL_PROJECT_PRODUCTION_URL`). Avec un domaine personnalisé, ajoutez la variable
d'environnement `SITE_URL=https://votre-domaine` dans **Settings → Environment Variables**, puis redéployez.

## Vérifier l'aperçu LinkedIn

Une fois le site en ligne, collez son URL dans le
[Post Inspector de LinkedIn](https://www.linkedin.com/post-inspector/) : il doit afficher votre
photo, le titre et la description. LinkedIn met l'aperçu en cache ; le Post Inspector force sa mise à jour.
