# EuroFoot ⚽

Bienvenue sur EuroFoot, votre tableau de bord complet pour le football européen !

## ⚠️ Important : Comment lancer le site ?

Ce site utilise une API externe (API-Football) pour récupérer les données. Pour des raisons de sécurité imposées par les navigateurs web (CORS), **vous ne pouvez pas simplement double-cliquer sur le fichier `index.html`** pour l'ouvrir. Si vous faites cela, l'API ne chargera pas et vous ne verrez aucune donnée.

### Méthode Recommandée (VS Code)
1. Installez l'extension **Live Server** dans Visual Studio Code.
2. Faites un clic droit sur `index.html`.
3. Choisissez "Open with Live Server".

### Méthode Alternative (Python)
Si vous avez Python installé sur votre ordinateur :
1. Ouvrez un terminal dans le dossier du projet.
2. Lancez le fichier `start.bat` (Windows) ou `start.sh` (Mac/Linux) fourni dans ce dossier.
3. Ouvrez votre navigateur à l'adresse indiquée (généralement `http://localhost:8000`).

## Problème "Impossible d'ouvrir sur mon IDE"
Si vous téléchargez le projet depuis GitHub (fichier ZIP), assurez-vous de :
1. **Décompresser** (Extraire) tout le contenu du ZIP dans un dossier sur votre bureau.
2. Ouvrir ce dossier avec votre IDE (VS Code, etc.), et pas seulement les fichiers un par un.

## Configuration de l'API
La clé API est pré-configurée dans `assets/js/config.js`.
Attention : La limite est de **100 requêtes par jour**. Si les données ne chargent plus, vous avez peut-être atteint cette limite.
Vous pouvez remettre le mode "Mock" (données factices) en changeant `USE_MOCK_DATA: true` dans le fichier `config.js` pour continuer à tester sans limite.

## Fonctionnalités
- Classement des 5 grands championnats.
- Matchs en direct (simulé) et calendrier.
- Création d'équipe (Drag & Drop).
- Recherche de joueurs.

Bon match !
