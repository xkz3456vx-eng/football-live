/**
 * Gestion du Drag & Drop pour le constructeur d'équipe.
 * Permet de glisser des joueurs depuis la liste vers le terrain.
 */

document.addEventListener('DOMContentLoaded', async () => {
    const playersContainer = document.getElementById('players-container');

    // Au chargement, on récupère une liste de joueurs (ici Mock PSG pour l'exemple/démo)
    // En mode réel, cela pourrait être dynamique ou une liste de favoris.
    // Pour l'instant, on utilise une requête fixe pour peupler la sidebar.
    // On utilise l'API pour récupérer les joueurs du PSG (Team 85) en Ligue 1 (61).
    const players = await api.fetch('players', { season: CONFIG.SEASON, league: 61, team: 85 });

    if (players && players.length > 0) {
        playersContainer.innerHTML = '';
        players.forEach((p, index) => {
            const player = p.player;
            // Création de la carte joueur draggable
            const card = document.createElement('div');
            card.className = 'player-card';
            card.draggable = true; // Attribut HTML5 essentiel
            card.id = `player-${index}`;
            card.innerHTML = `
                <img src="${player.photo}" alt="${player.name}">
                <div>
                    <strong>${player.name}</strong><br>
                    <small>${p.statistics[0].games.position}</small>
                </div>
            `;

            // Écouteur pour le début du glissement
            card.addEventListener('dragstart', dragStart);
            playersContainer.appendChild(card);
        });
    } else {
        playersContainer.innerHTML = 'Erreur chargement joueurs ou quota dépassé.';
    }

    // Configuration des zones de dépôt (les cercles sur le terrain)
    const zones = document.querySelectorAll('.pitch-player');
    zones.forEach(zone => {
        zone.addEventListener('dragover', dragOver);
        zone.addEventListener('dragenter', dragEnter);
        zone.addEventListener('dragleave', dragLeave);
        zone.addEventListener('drop', drop);
    });
});

let draggedItem = null;

/**
 * Appelé quand l'utilisateur commence à glisser un élément.
 */
function dragStart(e) {
    draggedItem = this;
    e.dataTransfer.setData('text/plain', this.id);
    // Petit effet visuel
    setTimeout(() => this.style.opacity = '0.5', 0);
}

/**
 * Appelé quand un élément glissé passe au-dessus d'une zone de dépôt.
 * Nécessaire d'empêcher le comportement par défaut pour autoriser le drop.
 */
function dragOver(e) {
    e.preventDefault();
}

/**
 * Appelé quand l'élément entre dans la zone de dépôt.
 * Ajoute un effet visuel (agrandissement).
 */
function dragEnter(e) {
    e.preventDefault();
    this.style.transform = 'scale(1.1)';
    this.style.borderColor = 'yellow';
}

/**
 * Appelé quand l'élément quitte la zone de dépôt sans être lâché.
 * Retire l'effet visuel.
 */
function dragLeave(e) {
    this.style.transform = 'scale(1)';
    this.style.borderColor = 'var(--accent-color)';
}

/**
 * Appelé quand l'élément est lâché dans la zone.
 */
function drop(e) {
    e.preventDefault();
    // Reset du style de la zone
    this.style.transform = 'scale(1)';
    this.style.borderColor = 'var(--accent-color)';

    if (draggedItem) {
        // On clone l'image du joueur pour la mettre dans le cercle sur le terrain
        const img = draggedItem.querySelector('img').cloneNode(true);
        this.innerHTML = ''; // On efface le texte (ex: "GK")
        this.appendChild(img);

        // On remet l'opacité de l'élément original dans la liste
        draggedItem.style.opacity = '1';
        draggedItem = null;
    }
}
