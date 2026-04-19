const puppeteer = require("puppeteer");
const path = require("path");
const fs = require("fs");

const GAMES_DIR = path.resolve(__dirname, "../games");
const VIEWPORT = { width: 375, height: 667 };
const WAIT_MS = 3000;

function collectFolders(dir) {
  const results = [];
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (!fs.statSync(full).isDirectory()) continue;
    if (fs.existsSync(path.join(full, "index.html"))) results.push(full);
    results.push(...collectFolders(full));
  }
  return results;
}

async function generatePreviews() {
  const gameFolders = collectFolders(GAMES_DIR);

  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewport(VIEWPORT);

  for (const folder of gameFolders) {
    const indexPath = path.join(folder, "index.html");
    const previewPath = path.join(folder, "preview.png");
    const fileUrl = "file://" + indexPath;
    const label = path.relative(GAMES_DIR, folder);

    process.stdout.write(`Capturing ${label}... `);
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
