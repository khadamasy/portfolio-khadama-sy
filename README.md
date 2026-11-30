# Portfolio — Khadama SY · Cybersécurité & DevOps

Site portfolio professionnel en **Vue.js 3 + Vite**, responsive (ordinateur, tablette, téléphone), sans dépendance superflue :
seulement `vue` (exécution), `vite` et `@vitejs/plugin-vue` (développement).

## Démarrer

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # version de production dans dist/
npm run preview    # tester la version de production
```

Prérequis : Node.js 18 ou plus récent.

## Personnaliser (un seul fichier)

Tout le contenu est dans **`src/data/profile.js`**. Un champ vide (`''`) n'est pas affiché sur le site.

| À faire | Où |
|---|---|
| Ajouter votre **photo** | Déposez-la dans `public/img/` puis `photo: '/img/votre-photo.jpg'` |
| Ajouter votre **CV** | Remplacez `public/cv/CV-Khadama-SY.pdf` (même nom) — le fichier actuel est un emplacement provisoire |
| **E-mail, téléphone, ville** | `email`, `phone`, `location` |
| **LinkedIn** | `linkedin: 'https://www.linkedin.com/in/…'` |
| **Expériences** | tableau `experiences` (un modèle est en commentaire) |
| **Certifications** | tableau `certifications` (section masquée tant qu'il est vide) |
| **Détails du projet SDN** | `projects[0]` : démarche, résultats, technologies (`stack`), liens |

## Formulaire de contact

Deux modes, choisis automatiquement :

1. **Formspree (recommandé)** : créez un formulaire gratuit sur <https://formspree.io>, puis collez son adresse dans
   `formEndpoint: 'https://formspree.io/f/xxxxxxx'`. Les messages arrivent dans votre boîte e-mail.
2. **Sans service** : le bouton ouvre la messagerie du visiteur avec le message pré-rempli vers votre `email`.

Le formulaire vérifie les champs, bloque les robots (champ piège invisible) et limite les envois répétés.

## Structure

```
src/
├── data/profile.js           # tout le contenu du site
├── App.vue                   # assemblage des sections
├── main.js                   # démarrage + directive v-reveal (animations)
├── styles/main.css           # charte : bleu nuit, blanc, bleu électrique
├── composables/
│   ├── useActiveSection.js   # lien actif du menu + défilement doux
│   └── useReveal.js          # apparition au défilement (respecte « réduire les animations »)
└── components/
    ├── AppHeader.vue  HeroSection.vue  AboutSection.vue  SkillsSection.vue
    ├── ExperienceSection.vue  ProjectsSection.vue  ProjectModal.vue
    ├── EducationSection.vue  ContactSection.vue  ContactForm.vue
    ├── AppFooter.vue  SectionHeading.vue  BaseIcon.vue (icônes SVG intégrées)
public/
├── cv/CV-Khadama-SY.pdf      # à remplacer par votre CV
├── img/                      # vos photos
├── fonts/                    # police Poppins (licence OFL), hébergée localement
├── _headers                  # en-têtes de sécurité (Netlify)
vercel.json                   # en-têtes de sécurité (Vercel)
```

## Fonctionnalités

- Menu fixe avec lien actif, menu burger sur mobile (fermeture par Échap ou au clic)
- Accueil animé (réseau en arrière-plan, rôles qui défilent), emplacement photo avec initiales par défaut
- Projets avec fenêtre de détail accessible au clavier et adresse partageable (`/#projet-jumelles-store`)
- Boutons « Télécharger mon CV », e-mail, GitHub, LinkedIn
- Accessibilité : lien d'évitement, focus visible, libellés ARIA, contrastes élevés, animations désactivées si l'utilisateur le demande
- Sécurité : aucun `v-html`, liens externes en `noopener noreferrer`, politique de sécurité du contenu (CSP) prête pour Netlify/Vercel

## Mettre en ligne

- **Netlify** ou **Vercel** : importez le dépôt GitHub, commande `npm run build`, dossier `dist`.
- **GitHub Pages** : ajoutez `base: '/nom-du-depot/'` dans `vite.config.js`, puis publiez `dist/`.
