# AIGUITRANS - Site Vitrine Professionnel

Site vitrine moderne et professionnel pour AIGUITRANS, entreprise de transport et logistique.

## 🚀 Technologies Utilisées

- **React 18** - Framework JavaScript moderne
- **Vite** - Build tool rapide et moderne
- **Tailwind CSS** - Framework CSS utilitaire
- **Framer Motion** - Animations fluides
- **React Hook Form** - Gestion des formulaires
- **Lucide React** - Icônes modernes
- **React Intersection Observer** - Animations au scroll

## 📁 Structure du Projet

```
aiguitrans-vitrine/
├── public/
│   ├── site.webmanifest
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Stats.jsx
│   │   ├── Services.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── ScrollToTop.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🛠️ Installation et Développement

### Prérequis
- Node.js 16+ 
- npm ou yarn

### Installation
```bash
# Cloner le projet
git clone <repository-url>
cd aiguitrans-vitrine

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Le site sera accessible sur `http://localhost:3000`

### Scripts Disponibles

```bash
# Développement
npm run dev

# Build de production
npm run build

# Preview du build
npm run preview

# Linting
npm run lint
npm run lint:fix
```

## 🎨 Personnalisation

### Couleurs
Les couleurs sont définies dans `tailwind.config.js` :
- **Primary** : Bleu marine professionnel (#1B365D)
- **Secondary** : Rouge corporate (#C8102E)
- **Accent** : Vert logistique (#2C5F2D)

### Contenu
Modifiez le contenu directement dans les composants :
- `src/components/Hero.jsx` - Section principale
- `src/components/Services.jsx` - Services proposés
- `src/components/Contact.jsx` - Informations de contact

## 📱 Fonctionnalités

### ✅ Responsive Design
- Mobile-first approach
- Breakpoints optimisés
- Navigation mobile avec menu hamburger

### ✅ Animations
- Animations au scroll avec Intersection Observer
- Transitions fluides avec Framer Motion
- Micro-interactions sur les boutons

### ✅ SEO Optimisé
- Meta tags complets
- Sitemap XML
- Robots.txt
- Structure sémantique HTML5
- Open Graph et Twitter Cards

### ✅ Performance
- Code splitting automatique
- Images optimisées
- Lazy loading
- Bundle size optimisé

### ✅ Accessibilité
- Navigation au clavier
- ARIA labels
- Contraste optimisé
- Structure sémantique

## 🚀 Déploiement

### Vercel (Recommandé)
```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel

# Configuration automatique détectée
```

### Netlify
```bash
# Build
npm run build

# Déployer le dossier dist/
```

### Serveur Web Classique
```bash
# Build
npm run build

# Copier le contenu de dist/ vers votre serveur web
```

## 📊 Analytics et Monitoring

### Google Analytics
Ajoutez votre ID de tracking dans `index.html` :
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
```

### Google Search Console
1. Ajoutez votre site dans Google Search Console
2. Vérifiez la propriété avec le fichier HTML fourni
3. Soumettez le sitemap : `https://votre-domaine.com/sitemap.xml`

## 🔧 Configuration Avancée

### Variables d'Environnement
Créez un fichier `.env.local` :
```env
VITE_SITE_URL=https://aiguitrans.fr
VITE_CONTACT_EMAIL=contact@aiguitrans.fr
VITE_PHONE=01 23 45 67 89
```

### Intégration Backend
Le formulaire de contact est prêt pour l'intégration avec :
- API REST
- Services d'email (EmailJS, SendGrid, etc.)
- CMS headless

## 📞 Support

Pour toute question ou personnalisation :
- Email : contact@aiguitrans.fr
- Téléphone : 01 23 45 67 89

## 📄 Licence

MIT License - Voir le fichier LICENSE pour plus de détails.

---

**AIGUITRANS** - Votre partenaire transport et logistique de confiance
