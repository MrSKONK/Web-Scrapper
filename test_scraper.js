const { scrapeUrl } = require('./scraper');
const fs = require('fs');

async function test() {
    try {
        console.log("Starting scrape...");
        const result = await scrapeUrl('http://example.com');
        console.log("Success! Folder created:", result);
    } catch(err) {
        fs.writeFileSync('error.json', JSON.stringify({ message: err.message, stack: err.stack }));
        console.error("Failed, wrote to error.json");
    }
}
test();
