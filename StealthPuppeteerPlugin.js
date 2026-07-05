const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
puppeteer.use(StealthPlugin());

class StealthPuppeteerPlugin {
    constructor(options = {}) {
        this.launchOptions = options.launchOptions || {};
        this.gotoOptions = options.gotoOptions || {};
        this.scrollToBottom = options.scrollToBottom || null;
        this.browser = null;
        this.headers = {};
    }

    apply(registerAction) {
        registerAction('beforeStart', async () => {
            this.browser = await puppeteer.launch(this.launchOptions);
        });

        registerAction('beforeRequest', async ({ requestOptions }) => {
            if (requestOptions.headers && Object.keys(requestOptions.headers).length > 0) {
                this.headers = Object.assign({}, requestOptions.headers);
            }
            return { requestOptions };
        });

        registerAction('afterResponse', async ({ response }) => {
            const contentType = response.headers['content-type'];
            const isHtml = contentType && contentType.split(';')[0] === 'text/html';
            if (isHtml) {
                const url = response.url;
                const page = await this.browser.newPage();

                if (Object.keys(this.headers).length > 0) {
                    await page.setExtraHTTPHeaders(this.headers);
                }

                await page.goto(url, this.gotoOptions);

                if (this.scrollToBottom) {
                    await this.scrollToBottomBrowser(page, this.scrollToBottom.timeout, this.scrollToBottom.viewportN);
                }

                const content = await page.content();
                await page.close();

                // convert utf-8 -> binary string because website-scraper needs binary
                return Buffer.from(content).toString('binary');
            } else {
                return response.body;
            }
        });

        registerAction('afterFinish', () => this.browser && this.browser.close());
    }

    async scrollToBottomBrowser(page, timeout, viewportN) {
        await page.evaluate(async (timeout, viewportN) => {
            await new Promise((resolve) => {
                let totalHeight = 0;
                const distance = 200;
                let scrolls = 0;
                const timer = setInterval(() => {
                    const scrollHeight = document.body.scrollHeight;
                    window.scrollBy(0, distance);
                    totalHeight += distance;
                    scrolls++;

                    if (totalHeight >= scrollHeight || scrolls >= viewportN) {
                        clearInterval(timer);
                        resolve();
                    }
                }, Math.max(10, Math.floor(timeout / viewportN)));
            });
        }, timeout, viewportN);
    }
}

module.exports = StealthPuppeteerPlugin;
