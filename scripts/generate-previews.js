const puppeteer = require("puppeteer");
const path = require("path");
const fs = require("fs");

const GAMES_DIR = path.resolve(__dirname, "../games");
const VIEWPORT = { width: 375, height: 667 };
const WAIT_MS = 3000;

async function generatePreviews() {
  const gameFolders = fs.readdirSync(GAMES_DIR).filter((name) => {
    const indexPath = path.join(GAMES_DIR, name, "index.html");
    return fs.existsSync(indexPath);
  });

  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewport(VIEWPORT);

  for (const folder of gameFolders) {
    const indexPath = path.join(GAMES_DIR, folder, "index.html");
    const previewPath = path.join(GAMES_DIR, folder, "preview.png");
    const fileUrl = "file://" + indexPath;

    process.stdout.write(`Capturing ${folder}... `);
    try {
      await page.goto(fileUrl, { waitUntil: "networkidle0", timeout: 15000 });
      await new Promise((r) => setTimeout(r, WAIT_MS));
      await page.screenshot({ path: previewPath });
      console.log("done");
    } catch (err) {
      console.log(`FAILED (${err.message})`);
    }
  }

  await browser.close();
  console.log("\nAll previews generated.");
}

generatePreviews();
