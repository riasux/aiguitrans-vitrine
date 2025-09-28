# Guide de Contribution - AIGUITRANS

Merci de votre intérêt pour contribuer au projet AIGUITRANS ! 

## 🚀 Démarrage Rapide

### Prérequis
- Node.js 16+
- npm ou yarn
- Git

### Installation
```bash
# Cloner le repository
git clone https://github.com/votre-username/aiguitrans-vitrine.git
cd aiguitrans-vitrine

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

## 📝 Processus de Contribution

### 1. Fork et Clone
1. Fork le repository sur GitHub
2. Clone votre fork localement
3. Ajoutez le repository original comme remote upstream

```bash
git remote add upstream https://github.com/original-owner/aiguitrans-vitrine.git
```

### 2. Créer une Branche
```bash
git checkout -b feature/nom-de-votre-fonctionnalite
# ou
git checkout -b fix/description-du-bug
```

### 3. Développement
- Suivez les conventions de code existantes
- Ajoutez des tests si nécessaire
- Documentez vos changements

### 4. Tests
```bash
# Lancer les tests
npm run test

# Vérifier le linting
npm run lint

# Build de production
npm run build
```

### 5. Commit et Push
```bash
git add .
git commit -m "feat: ajouter nouvelle fonctionnalité"
git push origin feature/nom-de-votre-fonctionnalite
```

### 6. Pull Request
1. Créer une Pull Request sur GitHub
2. Remplir le template de PR
3. Attendre la review

## 🎨 Conventions de Code

### Nommage
- **Branches** : `feature/nom-descriptif` ou `fix/nom-descriptif`
- **Commits** : Utiliser le format conventional commits
- **Composants** : PascalCase (ex: `Header.jsx`)
- **Variables** : camelCase (ex: `isVisible`)

### Structure des Commits
```
type(scope): description

feat: ajouter nouvelle section
fix: corriger bug navigation
docs: mettre à jour README
style: améliorer CSS
refactor: refactoriser composant
test: ajouter tests
```

### CSS/Styling
- Utiliser Tailwind CSS
- Préférer les classes utilitaires
- Créer des composants réutilisables
- Mobile-first approach

## 🧪 Tests

### Tests Unitaires
```bash
npm run test
```

### Tests E2E
```bash
npm run test:e2e
```

### Linting
```bash
npm run lint
npm run lint:fix
```

## 📚 Documentation

### Ajouter de la Documentation
- Mettre à jour le README si nécessaire
- Documenter les nouvelles fonctionnalités
- Ajouter des commentaires JSDoc pour les fonctions complexes

### Structure des Composants
```jsx
/**
 * Description du composant
 * @param {Object} props - Les propriétés du composant
 * @param {string} props.title - Le titre
 * @param {boolean} props.isVisible - Visibilité
 */
const MonComposant = ({ title, isVisible }) => {
  // Code du composant
}
```

## 🐛 Signaler un Bug

1. Vérifier que le bug n'a pas déjà été signalé
2. Créer une issue avec le template approprié
3. Fournir des informations détaillées :
   - Description du bug
   - Étapes pour reproduire
   - Comportement attendu vs réel
   - Screenshots si applicable
   - Environnement (OS, navigateur, version)

## ✨ Proposer une Fonctionnalité

1. Créer une issue avec le template "Feature Request"
2. Décrire la fonctionnalité en détail
3. Expliquer pourquoi elle serait utile
4. Proposer une implémentation si possible

## 🔄 Processus de Review

### Pour les Contributeurs
- Répondre aux commentaires rapidement
- Faire les modifications demandées
- Tester les changements localement

### Pour les Reviewers
- Vérifier la qualité du code
- Tester les fonctionnalités
- S'assurer que les tests passent
- Vérifier la documentation

## 📋 Checklist de PR

- [ ] Code testé localement
- [ ] Tests passent
- [ ] Linting OK
- [ ] Documentation mise à jour
- [ ] Pas de conflits
- [ ] Description claire de la PR

## 🎯 Types de Contributions

### Bienvenues
- Corrections de bugs
- Nouvelles fonctionnalités
- Améliorations de performance
- Documentation
- Tests
- Refactoring

### À Discuter
- Changements majeurs d'architecture
- Modifications de l'API
- Changements de design significatifs

## 📞 Support

- **Issues** : Utiliser GitHub Issues
- **Discussions** : GitHub Discussions
- **Email** : contact@aiguitrans.fr

## 📄 Licence

En contribuant, vous acceptez que vos contributions soient sous la même licence que le projet (MIT).

---

Merci de contribuer à AIGUITRANS ! 🚀
