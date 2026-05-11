const scrape = require('website-scraper').default || require('website-scraper');
const PuppeteerPlugin = require('website-scraper-puppeteer').default || require('website-scraper-puppeteer');
const fs = require('fs');
const path = require('path');

const EXTENSION_MAP = {
    css:    ['.css'],
    js:     ['.js', '.mjs'],
    assets: ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp', '.ico', '.mp4', '.webm', '.mp3', '.wav', '.avif'],
    fonts:  ['.woff', '.woff2', '.ttf', '.eot', '.otf']
};

function buildUrlFilter(filters) {
    const filterSet = new Set(filters);

    return (url) => {
        try {
            const pathname = new URL(url).pathname.toLowerCase();
            const ext = path.extname(pathname);

            // HTML / no extension : toujours autorisé
            if (!ext || ext === '.html' || ext === '.htm') return true;

            for (const [type, exts] of Object.entries(EXTENSION_MAP)) {
                if (exts.includes(ext)) {
                    return filterSet.has(type);
                }
            }

            // Extension inconnue : autorisée par défaut
            return true;
        } catch {
            return true;
        }
    };
}

async function scrapeUrl(targetUrl, filters = ['html', 'css', 'js', 'assets', 'fonts']) {
    if (!targetUrl.startsWith('http://') && !targetUrl.startsWith('https://')) {
        targetUrl = 'https://' + targetUrl;
    }

    let parsedUrl;
    try {
        parsedUrl = new URL(targetUrl);
    } catch (e) {
        throw new Error('URL invalide : ' + targetUrl);
    }

    const hostname = parsedUrl.hostname.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const folderName = `${hostname}_${timestamp}`;

    const rootResultsDir = path.join(__dirname, 'results');
    if (!fs.existsSync(rootResultsDir)) {
        fs.mkdirSync(rootResultsDir);
    }

    const resultsDir = path.join(rootResultsDir, folderName);

    try {
        await scrape({
            urls: [parsedUrl.href],
            directory: resultsDir,
            urlFilter: buildUrlFilter(filters),
            plugins: [
                new PuppeteerPlugin({
                    launchOptions: {
                        headless: 'new',
                        args: [
                            '--no-sandbox',
                            '--disable-setuid-sandbox',
                            '--disable-web-security',
                            '--disable-features=IsolateOrigins,site-per-process',
                            '--disable-extensions',
                            '--disable-default-apps',
                            '--no-default-browser-check',
                            '--disable-client-side-phishing-detection',
                            '--disable-component-update',
                        ]
                    },
                    scrollToBottom: {
                        timeout: 10000,
                        viewportN: 10
                    },
                    blockNavigation: true
                })
            ]
        });

        return folderName;
    } catch (e) {
        throw new Error('Erreur lors du scraping de la page : ' + e.message);
    }
}

module.exports = { scrapeUrl };
