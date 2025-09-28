# Guide de Déploiement - AIGUITRANS

## 🚀 Déploiement Rapide

### Option 1: Vercel (Recommandé)

1. **Préparation**
   ```bash
   # S'assurer que le build fonctionne
   npm run build
   ```

2. **Déploiement via Vercel CLI**
   ```bash
   # Installer Vercel CLI
   npm i -g vercel
   
   # Se connecter à Vercel
   vercel login
   
   # Déployer
   vercel
   
   # Suivre les instructions
   ```

3. **Configuration Vercel**
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

### Option 2: Netlify

1. **Via Netlify CLI**
   ```bash
   # Installer Netlify CLI
   npm i -g netlify-cli
   
   # Build
   npm run build
   
   # Déployer
   netlify deploy --prod --dir=dist
   ```

2. **Via Interface Web**
   - Connecter le repository GitHub
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`

### Option 3: Serveur Web Classique

1. **Build de production**
   ```bash
   npm run build
   ```

2. **Upload des fichiers**
   - Copier tout le contenu du dossier `dist/`
   - Uploader sur votre serveur web (Apache, Nginx, etc.)

## 🔧 Configuration Post-Déploiement

### 1. Domaine Personnalisé

**Vercel:**
- Aller dans Project Settings > Domains
- Ajouter votre domaine
- Configurer les DNS

**Netlify:**
- Aller dans Site Settings > Domain Management
- Ajouter votre domaine personnalisé

### 2. HTTPS/SSL
- Automatique avec Vercel et Netlify
- Pour serveur classique: configurer Let's Encrypt

### 3. Variables d'Environnement

Créer un fichier `.env.production` :
```env
VITE_SITE_URL=https://aiguitrans.fr
VITE_CONTACT_EMAIL=contact@aiguitrans.fr
VITE_PHONE=01 23 45 67 89
VITE_ANALYTICS_ID=G-XXXXXXXXXX
```

### 4. Analytics

**Google Analytics 4:**
1. Créer une propriété GA4
2. Ajouter le script dans `index.html`
3. Configurer les événements de conversion

**Google Search Console:**
1. Ajouter la propriété
2. Vérifier avec le fichier HTML
3. Soumettre le sitemap

## 📊 Monitoring et Performance

### 1. Lighthouse Audit
```bash
# Installer Lighthouse CLI
npm i -g lighthouse

# Audit local
lighthouse http://localhost:3000 --output html --output-path ./lighthouse-report.html
```

### 2. Monitoring en Production
- **Vercel Analytics** (inclus)
- **Google PageSpeed Insights**
- **GTmetrix**

## 🔄 Mises à Jour

### Déploiement Automatique
1. Connecter le repository GitHub
2. Configurer le déploiement automatique
3. Chaque push sur `main` déclenche un déploiement

### Déploiement Manuel
```bash
# Mise à jour du code
git pull origin main

# Build et déploiement
npm run build
vercel --prod  # ou netlify deploy --prod --dir=dist
```

## 🛡️ Sécurité

### 1. Headers de Sécurité
Ajouter dans la configuration du serveur :
```http
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=31536000
```

### 2. CSP (Content Security Policy)
```http
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:;
```

## 📱 Tests Post-Déploiement

### Checklist de Validation
- [ ] Site accessible sur le domaine
- [ ] HTTPS configuré
- [ ] Formulaire de contact fonctionnel
- [ ] Responsive design sur mobile
- [ ] Animations fluides
- [ ] Performance optimale (Lighthouse > 90)
- [ ] SEO (meta tags, sitemap)
- [ ] Analytics configuré

### Tests Multi-Navigateurs
- Chrome (desktop/mobile)
- Firefox (desktop/mobile)
- Safari (desktop/mobile)
- Edge

## 🚨 Dépannage

### Problèmes Courants

**Build échoue:**
```bash
# Nettoyer et réinstaller
rm -rf node_modules package-lock.json
npm install
npm run build
```

**404 sur les routes:**
- Configurer les redirections pour SPA
- Vercel: `vercel.json` avec rewrites
- Netlify: `_redirects` file

**Images ne se chargent pas:**
- Vérifier les chemins dans `public/`
- Optimiser les images (WebP)

## 📞 Support Technique

En cas de problème :
1. Vérifier les logs de déploiement
2. Tester en local avec `npm run preview`
3. Consulter la documentation de la plateforme
4. Contacter le support technique

---

**AIGUITRANS** - Déploiement professionnel garanti
