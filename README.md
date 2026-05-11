# 🕸️ Local Web Scraper App

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![Puppeteer](https://img.shields.io/badge/Puppeteer-40B5A4?style=for-the-badge&logo=puppeteer&logoColor=white)

Bienvenue dans votre application web de scraping local basée sur **Puppeteer** et **Express**.

Cette application propose une interface graphique simple vous permettant d'entrer l'URL d'un site pour le scraper dynamiquement. Elle simule le chargement de la page, gère le lazy-loading, et sauvegarde le code HTML calculé final. Vous bénéficiez également d'un historique visuel de tous vos scrapes via une barre latérale.

---

## ✨ Fonctionnalités

- 🔍 **Scraping Dynamique** : Support du chargement JavaScript et du lazy-loading via Puppeteer.
- 💾 **Sauvegarde Locale** : Les résultats sont stockés automatiquement dans le dossier `results/`.
- 🖥️ **Interface Graphique** : Une interface web épurée pour lancer vos requêtes facilement.
- 🕒 **Historique Intégré** : Retrouvez et consultez vos anciens scrapes directement depuis la barre latérale.

---

## 🛠️ Installation

Assurez-vous d'avoir [Node.js](https://nodejs.org/) installé sur votre machine.
Si vous venez de télécharger ce dossier et que vous n'avez pas encore installé les dépendances, exécutez la commande suivante dans le dossier racine :

```bash
npm install
```

---

## 🚀 Utilisation

Pour lancer l'application, tapez la commande suivante dans votre terminal (à l'intérieur du dossier du projet) :

```bash
npm start
```

_Le serveur démarrera sur le port `3000`._

Ensuite, ouvrez votre navigateur favori et rendez-vous sur : 👉 **[http://localhost:3000](http://localhost:3000)**

### Guide de l'interface :

1. **Champ de recherche** : Collez l'URL de votre choix (ex: `https://google.com`) et cliquez sur "Scraper".
2. **Historique** : Sur la gauche, vous retrouverez la liste des fichiers précédemment générés. Cliquez pour prévisualiser le code source.
3. **Fichiers physiques** : C'est dans le dossier `results/` que tous les fichiers `.html` et autres assets sont physiquement sauvegardés.

---

## ⚙️ Options avancées

Si vous souhaitez voir le navigateur Puppeteer s'ouvrir en temps réel lors du scraping (pratique pour débugger ou valider manuellement des étapes comme des captchas), vous pouvez modifier le fichier `scraper.js` (`headless: 'new'` -> `false`) **OU** simplement lancer le serveur avec la variable d'environnement dédiée :

**Windows (PowerShell) :**

```powershell
$env:SHOW_BROWSER="true"; npm start
```

**Mac/Linux :**

```bash
SHOW_BROWSER=true npm start
```
