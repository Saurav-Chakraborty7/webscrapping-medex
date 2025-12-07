// describe("Medex Full Pagination Scraper", () => {
//     it("Scrape all product URLs", async () => {
//         await browser.setTimeout({
//             pageLoad: 20000,
//             script: 20000
//         });

//         const allLinks = new Set();
//         let page = 1;

//         // Handles Medex security check page
//         await driver.pause(3000);
//         async function handleSecurityCheck() {
//             try {
//                 const btn = await $('//*[@id="captchaForm"]/div[2]/button');

//                 if (await btn.isExisting()) {
//                     console.log("Security check detected → clicking Continue");
//                     await btn.waitForClickable({ timeout: 10000 });
//                     await btn.click();
//                     await browser.pause(3000);
//                     return true;
//                 }
//             } catch (err) { }
//             return false;
//         }

//         async function loadPage(url) {
//             for (let i = 0; i < 3; i++) {
//                 try {
//                     await browser.url(url);

//                     // If security check appears, handle and retry
//                     const securityHandled = await handleSecurityCheck();
//                     if (securityHandled) {
//                         console.log("Retrying page after security check...");
//                         await browser.url(url);
//                     }

//                     return true;
//                 } catch (err) {
//                     console.log("Page load fail → retrying...");
//                     await browser.pause(1500);
//                 }
//             }
//             return false;
//         }

//         while (true) {
//             console.log(`Scraping page: ${page}`);
//             const url = `https://medex.com.bd/brands?page=${page}`;
//             const loaded = await loadPage(url);

//             if (!loaded) {
//                 console.log("Page failed to load → stopping");
//                 break;
//             }

//             await browser.pause(1000);

//             // Select all brand links
//             const items = await $$('a[href*="brands/"]');

//             if (items.length === 0) {
//                 console.log("No more items → full pagination complete.");
//                 break;
//             }

//             for (let item of items) {
//                 const href = await item.getAttribute("href");
//                 if (href) allLinks.add(href);
//             }

//             page++;
//             await browser.pause(600);
//         }

//         console.log("Total Unique Links:", allLinks.size);
//         console.log([...allLinks]);
//     });
// });

describe("UCD Test", () => {
    it("Open any site without detection", async () => {

        // use the undetected-chromedriver page
        const page = global.__UCD_BROWSER__.page;

        await page.goto("https://medex.com.bd");   // or any bot-blocking site
        await page.waitForTimeout(5000);

        console.log("Page loaded with UCD.");
    });
});

