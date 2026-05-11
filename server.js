const express = require('express');
const path = require('path');
const fs = require('fs');
const { scrapeUrl } = require('./scraper');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/results', express.static(path.join(__dirname, 'results')));

const resultsDir = path.join(__dirname, 'results');
if (!fs.existsSync(resultsDir)) {
    fs.mkdirSync(resultsDir);
}

// Endpoint pour déclencher un scrapping
app.post('/api/scrape', async (req, res) => {
    const { url, filters } = req.body;
    if (!url) {
        return res.status(400).json({ error: 'URL manquante' });
    }

    const activeFilters = Array.isArray(filters) && filters.length > 0
        ? filters
        : ['html', 'css', 'js', 'assets', 'fonts'];

    try {
        const folderName = await scrapeUrl(url, activeFilters);
        res.json({ success: true, fileName: folderName, path: `/results/${folderName}/index.html` });
    } catch (error) {
        console.error("Erreur lors du scraping:", error);
        res.status(500).json({ error: error.message });
    }
});

// Endpoint pour l'historique
app.get('/api/history', (req, res) => {
    try {
        const folders = fs.readdirSync(resultsDir)
            .filter(item => {
                const stat = fs.statSync(path.join(resultsDir, item));
                // Vérifier que c'est bien un dossier et qu'il contient index.html
                return stat.isDirectory() && fs.existsSync(path.join(resultsDir, item, 'index.html'));
            })
            .map(folder => {
                const stats = fs.statSync(path.join(resultsDir, folder));
                return {
                    name: folder,
                    path: `/results/${folder}/index.html`,
                    date: stats.mtime
                };
            })
            // Trier par date la plus récente
            .sort((a, b) => b.date - a.date);
        
        res.json(folders);
    } catch (error) {
        res.status(500).json({ error: 'Erreur lecture historique' });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Serveur démarré : http://localhost:${PORT}`);
});
