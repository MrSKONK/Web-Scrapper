# 📖 Guide d'Utilisation : Web Scraper Local

Ce guide vous accompagne pas à pas, de l'installation à l'utilisation avancée de votre nouvelle application web de "Web Scraping" (récupération de code source web).

---

## 🧐 Qu'est-ce que ça fait ?

Contrairement à la simple fonction "Afficher le code source de la page" de votre navigateur, ce scraper **exécute le site web en arrière-plan** via **Puppeteer**. Cela signifie qu'il :
1. Charge la page complète.
2. Exécute le code Javascript (qui génère souvent une grande partie de la page).
3. Simule le défilement (scroll) de l'utilisateur pour forcer le chargement de toutes les images ou données affichées au fur et à mesure (_lazy-loading_).
4. Sauvegarde le résultat exact (le DOM complet) dans un fichier HTML propre sur votre ordinateur.

---

## 🛠️ Installation Initiale

Si vous lancez ce projet pour la toute première fois, vous devez installer ses dépendances (Puppeteer, Express, etc.).

1. **Ouvrez votre terminal ou invite de commandes**.
2. **Déplacez-vous dans le dossier du scraper** (le chemin absolu sur votre machine) :
   ```bash
   cd "C:\wamp64\www\SmartStack\Web Scrapper"
   ```
3. **Puis lancez l'installation de NodeJS** :
   ```bash
   npm install
   ```
   > ⏳ *Patiente quelques minutes, il télécharge une version locale du navigateur Chromium (~150/200 mo).*

---

## 🚀 Lancer l'Application (Au Quotidien)

Dès que vous voulez utiliser le scraper, vous devez démarrer le petit "serveur" local qui affichera l'interface web.

1. **Dans votre terminal, toujours dans le dossier `Web Scrapper`**, tapez :
   ```bash
   npm start
   ```
2. Un message s'affichera indiquant : `🚀 Serveur démarré : http://localhost:3000`
3. **Ouvrez votre navigateur web habituel** (Chrome, Firefox, Safari...) et allez à l'adresse :
   🔗 **http://localhost:3000**

👉 **Pour arrêter le serveur** à la fin de votre session, retournez dans votre terminal et appuyez simultanément sur `CTRL + C` (ou `CMD + C` sur Mac).

---

## 🖱️ Utiliser l'Interface Graphique

1. Une fois sur la page `http://localhost:3000`, vous verrez un grand formulaire au centre.
2. **Saisissez l'URL (avec `https://` conseillé)** du site à copier dans le champ principal.
   - Exemple : `https://github.com`
3. **Cliquez sur "Scraper"**.
4. Patientez... Un message vous indiquera que l'outil travaille en arrière. Il est normal que cela prenne de 20 à 60 secondes pour lire une page très lourde, car le scraper laisse le temps à la page de s'animer ou de charger tous ses assets tranquillement.
5. Une fois fini, un bouton **"Ouvrir le fichier"** apparaît en vert. Cliquez dessus pour voir le résultat direct de ce que vous avez scrappé !

### 📁 L'Historique

Sur la gauche (ou via le bouton "Rafraîchir"), vous pouvez voir **tous les scappings précédents**.
Le scraper génère systématiquement des nouveaux fichiers sous le nom de domaine accompagné d'un horodatage.
- Exemple : `github_com_2026-03-05T15-05-30-000Z.html`
- **Où sont ces fichiers ?** Ils sont enregistrés physiquement dans : `C:\wamp64\www\SmartStack\Web Scrapper\results\` 

---

## 🦸‍♂️ Utilisation Avancée : Mode "Visible"

Parfois, un site bloque les robots ou demande une action (comme accepter des cookies complexes ou passer un Captcha). Par défaut le scraper est invisible ("Headless").

**Pour voir ce que fait le scraper en temps réel :**
Stoppez votre serveur (`CTRL + C`) et relancez la commande de démarrage avec la variable `SHOW_BROWSER`.

*   Sous Windows (Powershell) :
    ```powershell
    $env:SHOW_BROWSER="true"; npm start
    ```
*   Sous Windows (Invite de Commande historique / cmd) :
    ```cmd
    set SHOW_BROWSER=true && npm start
    ```
*   Sous Linux / Mac / Git Bash :
    ```bash
    SHOW_BROWSER=true npm start
    ```

**Que va t-il se passer ?**
Dès que vous cliquerez sur "Scraper" sur l'interface web, une VRAIE fenêtre Chrome va s'ouvrir. Le robot fera tout tout seul, mais **vous pourrez interagir si besoin** (comme cliquer sur un bouton de cookies manuellement avant que le compte à rebours de sauvegarde du DOM ne se termine).

---

## 📝 Résumé des Commandes Indispensables

| Action | Commande (Terminal) |
| :--- | :--- |
| **Aller dans le dossier** | `cd "C:\wamp64\www\SmartStack\Web Scrapper"` |
| **Installer (1ère fois)** | `npm install` |
| **Démarrer l'Appli** | `npm start` |
| **Démarrer avec navigateur ouvert**| `$env:SHOW_BROWSER="true"; npm start` |
| **Arrêter l'Appli** | `CTRL + C` au sein du terminal. |

Bon développement ! 🎉
