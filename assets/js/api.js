/**
 * Classe gérant toutes les interactions avec l'API Football (api-sports.io)
 */
class FootballAPI {
    constructor() {
        this.apiKey = CONFIG.API_KEY;
        this.baseUrl = CONFIG.API_BASE_URL;
        this.useMock = CONFIG.USE_MOCK_DATA;
        this.headers = {
            'x-apisports-key': this.apiKey
        };
    }

    /**
     * Méthode générique pour effectuer un appel fetch.
     * @param {string} endpoint - Le point de terminaison de l'API (ex: 'fixtures').
     * @param {object} params - Objet contenant les paramètres de requête (ex: { league: 61 }).
     * @returns {Promise<Array>} - Les données de la réponse API ou tableau vide en cas d'erreur.
     */
    async fetch(endpoint, params = {}) {
        // Si le mode Mock est activé dans config.js, on utilise les données locales
        if (this.useMock) {
            return this.mockFetch(endpoint, params);
        }

        const url = new URL(`${this.baseUrl}/${endpoint}`);
        Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));

        try {
            console.log(`[API] Fetching ${url.toString()}`);
            const response = await fetch(url, { headers: this.headers });
            const data = await response.json();

            // Gestion des erreurs renvoyées par l'API
            if (data.errors && Object.keys(data.errors).length > 0) {
                console.error("API Error:", data.errors);
                // Si erreur de quota, on pourrait avertir l'utilisateur ici
                if (data.errors.rateLimit) {
                    alert("Limite d'API atteinte pour aujourd'hui !");
                }
            }
            return data.response;
        } catch (error) {
            console.error('API Request failed:', error);

            // Détection si l'utilisateur ouvre via le protocole file://
            if (window.location.protocol === 'file:') {
                alert("ERREUR : L'API ne fonctionne pas en ouvrant le fichier directement (protocole file://). Veuillez lancer un serveur local (voir README.md).");
            } else {
                alert("Erreur de connexion à l'API. Vérifiez votre connexion internet ou la console (F12) pour plus de détails.");
            }

            return [];
        }
    }

    /**
     * Simule un appel API en utilisant des fichiers JSON locaux.
     * Utile pour le développement sans consommer le quota.
     */
    async mockFetch(endpoint, params) {
        // Simulation d'un délai réseau
        await new Promise(r => setTimeout(r, 500));

        console.log(`[MOCK] Fetching ${endpoint}`, params);

        if (endpoint === 'standings') {
            return this.loadJSON('assets/data/standings-61.json').then(data => data.response);
        }

        if (endpoint === 'fixtures') {
            return this.loadJSON('assets/data/fixtures-61.json').then(data => data.response);
        }

        if (endpoint === 'players') {
            return this.loadJSON('assets/data/players-psg.json').then(data => data.response);
        }

        return [];
    }

    /**
     * Charge un fichier JSON local.
     */
    async loadJSON(path) {
        try {
            const response = await fetch(path);
            return await response.json();
        } catch (e) {
            console.error("Erreur chargement mock:", e);
            return { response: [] };
        }
    }

    // --- Méthodes Spécifiques ---

    /**
     * Récupère le classement pour une ligue donnée.
     * @param {number} leagueId - ID de la ligue.
     */
    async getStandings(leagueId) {
        if(this.useMock) {
             // En mode mock, on renvoie toujours le fichier Ligue 1 par simplicité
             return this.fetch('standings', { season: CONFIG.SEASON, league: 61 });
        }
        return this.fetch('standings', { season: CONFIG.SEASON, league: leagueId });
    }

    /**
     * Récupère les matchs (fixtures).
     * @param {number} leagueId - ID de la ligue.
     * @param {boolean} live - Si vrai, tente de récupérer les matchs récents/live.
     */
    async getFixtures(leagueId, live = false) {
        let params = { season: CONFIG.SEASON, league: leagueId };

        if (live) {
            // L'API gratuite ne supporte pas toujours 'live=all' parfaitement pour toutes les ligues
            // ou peut être vide s'il n'y a pas de match *maintenant*.
            // On demande les 10 derniers matchs pour avoir du contenu à afficher.
            params.last = 10;
        } else {
            // Sinon les 10 prochains
            params.next = 10;
        }

        if (this.useMock) {
             return this.fetch('fixtures', { season: CONFIG.SEASON, league: 61 });
        }

        return this.fetch('fixtures', params);
    }

    /**
     * Recherche des joueurs par nom.
     * Note: L'API requiert obligatoirement une Ligue (ou Team) pour la recherche de joueurs.
     * @param {string} query - Nom du joueur.
     * @param {number} leagueId - ID de la ligue (optionnel, défaut Premier League si non fourni en mode réel).
     */
    async searchPlayers(query, leagueId = CONFIG.LEAGUES.PREMIER_LEAGUE) {
        if(this.useMock) {
            // Filtre localement dans le fichier mock
            const players = await this.fetch('players', { season: CONFIG.SEASON, league: 61, team: 85 });
            if(!players) return [];
            return players.filter(p =>
                p.player.name.toLowerCase().includes(query.toLowerCase())
            );
        }

        // Appel réel
        return this.fetch('players', { search: query, season: CONFIG.SEASON, league: leagueId });
    }
}

// Instance globale de l'API utilisable partout
const api = new FootballAPI();
