const ucd = require('undetected-chromedriver');

let driver;

module.exports = class UndetectedChromeService {

    async onPrepare() {
        driver = await ucd.launch({
            headless: false,
            args: [
                "--no-sandbox",
                "--disable-blink-features=AutomationControlled",
            ]
        });
    }

    async beforeSession() {
        global.__UCD_BROWSER__ = driver;
        global.__UCD_PAGE__ = driver.page;
    }

    async afterSession() {
        if (driver) {
            await driver.quit();
        }
    }
};
