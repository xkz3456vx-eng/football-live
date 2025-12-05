document.addEventListener('DOMContentLoaded', () => {
    // Inject Navbar
    const navbar = `
    <nav class="navbar">
        <a href="index.html" class="logo">⚽ EuroFoot</a>
        <ul class="nav-links">
            <li><a href="index.html" id="nav-home">Accueil</a></li>
            <li><a href="standings.html" id="nav-standings">Classement</a></li>
            <li><a href="matches.html" id="nav-matches">Matchs</a></li>
            <li><a href="team-builder.html" id="nav-builder">Créer mon équipe</a></li>
            <li><a href="search.html" id="nav-search">Recherche</a></li>
        </ul>
    </nav>
    `;
    document.body.insertAdjacentHTML('afterbegin', navbar);

    // Highlight active link
    const path = window.location.pathname;
    const page = path.split("/").pop() || 'index.html';
    const activeLink = document.querySelector(`.nav-links a[href="${page}"]`);
    if (activeLink) activeLink.classList.add('active');
});

function renderLoader(containerId) {
    document.getElementById(containerId).innerHTML = '<div class="loader">Chargement des données...</div>';
}
