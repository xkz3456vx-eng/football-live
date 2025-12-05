class FootballAPI {
    constructor() {
        this.apiKey = CONFIG.API_KEY;
        this.baseUrl = CONFIG.API_BASE_URL;
        this.useMock = CONFIG.USE_MOCK_DATA;
        this.headers = {
            'x-apisports-key': this.apiKey
        };
    }

    async fetch(endpoint, params = {}) {
        if (this.useMock) {
            return this.mockFetch(endpoint, params);
        }

        const url = new URL(`${this.baseUrl}/${endpoint}`);
        Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));

        try {
            const response = await fetch(url, { headers: this.headers });
            const data = await response.json();
            if (data.errors && Object.keys(data.errors).length > 0) {
                console.error("API Error:", data.errors);
                // Fallback to mock if API limits reached?
                // For now, just return data even if error
            }
            return data.response;
        } catch (error) {
            console.error('API Request failed:', error);
            return [];
        }
    }

    async mockFetch(endpoint, params) {
        // Simulate network delay
        await new Promise(r => setTimeout(r, 500));

        console.log(`[MOCK] Fetching ${endpoint}`, params);

        if (endpoint === 'standings') {
            // We only have Ligue 1 mock data for now, but we can reuse it or just show it for all leagues for demo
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

    async loadJSON(path) {
        const response = await fetch(path);
        return await response.json();
    }

    // Specific Methods
    async getStandings(leagueId) {
        // Force mock usage logic for different leagues if using mocks (to just return the one file we have)
        if(this.useMock) {
             // In a real mock scenario we'd have different files.
             // Here we reuse the Ligue 1 file but maybe change the league name in UI if we were advanced.
             // We'll just return the mocked Ligue 1 data for any league request to demonstrate functionality.
             return this.fetch('standings', { season: CONFIG.SEASON, league: 61 });
        }
        return this.fetch('standings', { season: CONFIG.SEASON, league: leagueId });
    }

    async getFixtures(leagueId, live = false) {
        let params = { season: CONFIG.SEASON, league: leagueId };
        if (live) {
            // params.live = 'all'; // Free tier doesn't support 'live' well usually or needs specific config
            // Better to fetch recent matches
             params.last = 10;
        } else {
            params.next = 10;
        }

        // For our mock strategy:
        // The mock file contains a set of fixtures. We will simulate "Live" by modifying them in the controller.
        if (this.useMock) {
             return this.fetch('fixtures', { season: CONFIG.SEASON, league: 61 });
        }

        return this.fetch('fixtures', params);
    }

    async searchPlayers(query) {
        if(this.useMock) {
            // Return mock players filtered by name locally
            const players = await this.fetch('players', { season: CONFIG.SEASON, league: 61, team: 85 });
            if(!players) return [];
            return players.filter(p =>
                p.player.name.toLowerCase().includes(query.toLowerCase())
            );
        }
        return this.fetch('players', { search: query, season: CONFIG.SEASON, league: CONFIG.LEAGUES.PREMIER_LEAGUE }); // Search needs league usually or is global? Global is ok.
    }
}

const api = new FootballAPI();
