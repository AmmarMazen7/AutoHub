# Rapport de TP - Tests Unitaires avec Vitest (AutoHub)

## 📝 1. Contexte
Ce rapport présente les travaux réalisés dans le cadre du TP sur l'apprentissage des tests unitaires en JavaScript avec **Vitest**. L'application choisie est **AutoHub**, une plateforme e-commerce de véhicules premium. 

L'objectif était de mettre en pratique les notions de testabilité en isolant la logique métier (calculs de panier, validation) et en mesurant l'impact de la couverture de code (Coverage) pour garantir une haute qualité de livraison et éviter les régressions.

---

## 📂 2. Arborescence du Projet (Section Tests)
Le projet est structuré pour séparer la logique pure (testable) du reste de l'application :

```text
autohub/
├── lib/
│   ├── cars-data.ts       # Base de données statique du catalogue
│   ├── cart-utils.ts      # Calculs du panier (Total, Taxe, Promo)
│   ├── order-utils.ts     # Validation & Frais de port (Démo Couverture)
│   └── cart-context.tsx   # Contexte React (Utilise cart-utils)
└── tests/
    ├── cars-data.test.ts  # Validation de l'intégrité des données
    ├── cart-utils.test.ts # Tests exhaustifs des calculs
    └── order-utils.test.ts # Tests partiels (Couverture < 100%)
```

---

## ⚙️ 3. Lancement des Tests
Pour exécuter les tests et générer les rapports, utilisez les commandes suivantes :

1. **Lancement standard (Watch mode)** :
   ```bash
   npm run test
   ```
2. **Lancement ponctuel (One-run)** :
   ```bash
   npx vitest run
   ```
3. **Lancement avec Couverture de code (Coverage)** :
   ```bash
   npm run test:coverage
   # ou
   npx vitest run --coverage
   ```

---

## 🛠️ 4. Fonctionnalités Testées
Nous avons rédigé **21 tests** répartis sur 3 modules :

### A. Calculs Panier (`cart-utils.ts`)
- **`calculateTotal`** : Vérifie la somme avec plusieurs articles, gère les listes vides et les objets `null`.
- **`calculateTax`** : Calcule 20% par défaut, gère les taux personnalisables et bloque les valeurs négatives.
- **`applyDiscount`** : Applique les codes `AUTOHUB10` (10%) et `SUMMER20` (20%), gère les espaces et la casse, et protège les montants négatifs.

### B. Intégrité Catalogue (`cars-data.ts`)
- **IDs Uniques** : S'assure qu'aucun véhicule ne partage d'identifiant.
- **Prix & Années** : Valide que les prix sont strictement positifs et les années réalistes.
- **URL Médias** : Vérifie que le format des images commence par `http(s)://`.

### C. Validation Commandes (`order-utils.ts`)
- **`validateOrder`** : Vérifie la structure nécessaire pour valider un achat.
- **`calculateShipping`** : Gère les seuils de gratuité et les tarifs nationaux/internationaux.

---

## 📊 5. Interprétation des Captures

### 📸 Lancement des Tests
![Vitest Tests Pass](./docs/vitest_pass.png)

**Interprétation détaillée :**
- **Test Files (3 passed)** : Vitest a scanné et validé les 3 fichiers de test créés. L'intégration de nouvelles fonctionnalités n'a pas impacté la structure globale.
- **Tests (21 passed)** : L'intégralité des 21 scénarios de validation sont au vert (Success 100%). Cela certifie que les cas limites (Taxes négatives, codes promos erronés, duplication d'IDs) sont gérés de manière sécurisée.
- **Bénéfice** : Un temps d'exécution d'environ 700ms garantit que l'équipe peut lancer ces tests en continu (Watch Mode) à chaque modification de code sans perturber le flux de développement (Feedback loop ultra-rapide).

---

### 📸 Rapport de Couverture (Coverage)
![Vitest Coverage Report](./docs/vitest_coverage.png)

**Interprétation détaillée :**
- **Sécurité Maximale (100%)** : Le catalogue (`cars-data.ts`) et la gestion du panier (`cart-utils.ts`) bénéficient d'un blindage total. Chaque ligne de code et chaque branche logique (`if/else`) est validée. C'est l'état idéal pour du code sensible.
- **Alerte Qualité (56.25%)** : Le module `order-utils.ts` affiche un taux de couverture plus faible. L'outil relève les lignes **18-20** comme "Uncovered Line #s" (Non couvertes).
- **Utilité d'Audit** : Cet écart a été **sciemment provoqué** en omettant de tester les livraisons internationales ou les erreurs de montant. Cette capture met en lumière le rôle d'audit de Vitest : il pointe précisément vers les fonctions nécessitant un effort de test supplémentaire avant une mise en production.

---

## 📈 6. Conclusion
Ce TP démontre la puissance et la flexibilité de **Vitest** pour la mise en place de tests unitaires robustes. 

1. **Sécurité** : L'adoption des tests unitaire accélère la détection de bugs critiques dès la phase de codage, économisant des heures de débogage en environnement de production.
2. **Maintenabilité** : La couverture de code offre un tableau de bord visuel et pragmatique pour orienter l'effort de développement sur les zones les plus vulnérables.
3. **Productivité** : La rapidité d'exécution et l'intégration des rapports en font l'outil parfait pour un cycle d'intégration continue moderne (CI/CD).

