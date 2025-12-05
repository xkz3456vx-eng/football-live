// Drag and Drop Logic

document.addEventListener('DOMContentLoaded', async () => {
    const playersContainer = document.getElementById('players-container');

    // Fetch mock players (PSG)
    const players = await api.fetch('players', { season: CONFIG.SEASON, league: 61, team: 85 });

    if (players && players.length > 0) {
        playersContainer.innerHTML = '';
        players.forEach((p, index) => {
            const player = p.player;
            const card = document.createElement('div');
            card.className = 'player-card';
            card.draggable = true;
            card.id = `player-${index}`;
            card.innerHTML = `
                <img src="${player.photo}" alt="${player.name}">
                <div>
                    <strong>${player.name}</strong><br>
                    <small>${p.statistics[0].games.position}</small>
                </div>
            `;

            card.addEventListener('dragstart', dragStart);
            playersContainer.appendChild(card);
        });
    } else {
        playersContainer.innerHTML = 'Erreur chargement joueurs.';
    }

    // Pitch Drop Zones
    const zones = document.querySelectorAll('.pitch-player');
    zones.forEach(zone => {
        zone.addEventListener('dragover', dragOver);
        zone.addEventListener('dragenter', dragEnter);
        zone.addEventListener('dragleave', dragLeave);
        zone.addEventListener('drop', drop);
    });
});

let draggedItem = null;

function dragStart(e) {
    draggedItem = this;
    e.dataTransfer.setData('text/plain', this.id);
    setTimeout(() => this.style.opacity = '0.5', 0);
}

function dragOver(e) {
    e.preventDefault(); // Necessary to allow dropping
}

function dragEnter(e) {
    e.preventDefault();
    this.style.transform = 'scale(1.1)';
    this.style.borderColor = 'yellow';
}

function dragLeave(e) {
    this.style.transform = 'scale(1)';
    this.style.borderColor = 'var(--accent-color)';
}

function drop(e) {
    e.preventDefault();
    this.style.transform = 'scale(1)';
    this.style.borderColor = 'var(--accent-color)';

    if (draggedItem) {
        // Clone the image to put in the circle
        const img = draggedItem.querySelector('img').cloneNode(true);
        this.innerHTML = ''; // Clear position label (e.g. "GK")
        this.appendChild(img);

        // Optional: Reset opacity of dragged item in list or remove it?
        // Let's keep it in list but reset opacity
        draggedItem.style.opacity = '1';
        draggedItem = null;
    }
}
