const { exec } = require("child_process");
const apps = require("./apps.json");
const fs = require("fs");
const path = require("path");

function openApp(appName) {
  const target = appName.toLowerCase().trim();

  let appPath = null;

  for (const [name, path] of Object.entries(apps)) {
    if (
      name === target ||
      name.includes(target) ||
      target.includes(name)
    ) {
      appPath = path;
      break;
    }
  }

  if (!appPath) {
    return {
      success: false,
      message: `App not found: ${appName}`
    };
  }

  exec(`"${appPath}"`);

  return {
    success: true,
    message: `${appName} opened`
  };
}

function openWebsite(site) {
const websites = {
  // AI
  chatgpt: "https://chatgpt.com",
  gemini: "https://gemini.google.com",
  claude: "https://claude.ai",
  deepseek: "https://chat.deepseek.com",
  perplexity: "https://perplexity.ai",

  // Development
  github: "https://github.com",
  gitlab: "https://gitlab.com",
  stackoverflow: "https://stackoverflow.com",
  npm: "https://npmjs.com",
  vercel: "https://vercel.com",
  netlify: "https://netlify.com",
  render: "https://render.com",
  railway: "https://railway.app",

  // Google
  google: "https://google.com",
  gmail: "https://mail.google.com",
  drive: "https://drive.google.com",
  docs: "https://docs.google.com",
  sheets: "https://sheets.google.com",
  maps: "https://maps.google.com",
  youtube: "https://youtube.com",

  // Social
  whatsapp: "https://web.whatsapp.com",
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
  linkedin: "https://linkedin.com",
  x: "https://x.com",
  reddit: "https://reddit.com",

  // Shopping
  amazon: "https://amazon.in",
  flipkart: "https://flipkart.com",
  myntra: "https://myntra.com",
  meesho: "https://meesho.com",
  ajio: "https://ajio.com",

  // Learning
  udemy: "https://udemy.com",
  coursera: "https://coursera.org",
  freecodecamp: "https://freecodecamp.org",
  geeksforgeeks: "https://geeksforgeeks.org",
  w3schools: "https://w3schools.com",

  // Design
  figma: "https://figma.com",
  canva: "https://canva.com",

  // Cloud & DB
  mongodb: "https://cloud.mongodb.com",
  firebase: "https://console.firebase.google.com",
  supabase: "https://supabase.com",

  // Productivity
  notion: "https://notion.so",
  trello: "https://trello.com",
  zoom: "https://zoom.us",
  discord: "https://discord.com",
  slack: "https://slack.com",

  // Shopify
  shopify: "https://shopify.com",
  partner: "https://partners.shopify.com"
};

  const url = websites[site.toLowerCase()];

  if (!url) {
    return {
      success: false,
      message: `Website not found: ${site}`
    };
  }

  exec(`start "" "${url}"`);

  return {
    success: true,
    message: `${site} opened`
  };
}

function searchGoogle(query) {
  const url =
    `https://www.google.com/search?q=${encodeURIComponent(query)}`;

  exec(`start "" "${url}"`);

  return {
    success: true,
    message: `Searching: ${query}`
  };
}

function findProjectAndOpenVSCode(projectName) {

  

  const skipFolders = [
    "node_modules",
    ".git",
    "dist",
    "build",
    ".next",
    ".cache"
  ];

  const searchLocations = [

    "D:\\all",

    path.join(
      process.env.USERPROFILE,
      "Desktop"
    ),

    path.join(
      process.env.USERPROFILE,
      "Downloads"
    ),

    path.join(
      process.env.USERPROFILE,
      "Documents"
    ),

    "D:\\"
  ];

  function searchFolder(dir) {

    try {

      const items =
        fs.readdirSync(dir);

      for (const item of items) {

        const fullPath =
          path.join(dir, item);

        let stat;

        try {
          stat =
            fs.statSync(fullPath);
        }
        catch {
          continue;
        }

        if (!stat.isDirectory())
          continue;

        const folderName =
          item.toLowerCase();

        if (
          skipFolders.includes(
            folderName
          )
        ) {
          continue;
        }

        if (
          folderName.includes(
            projectName.toLowerCase()
          )
        ) {

          exec(
            `code "${fullPath}"`
          );

          return fullPath;
        }

        const found =
          searchFolder(fullPath);

        if (found)
          return found;

      }

      

    }

    catch {}

    return null;
  }

  for (const location of searchLocations) {

    const found =
      searchFolder(location);

    if (found) {

      return {
        success: true,
        message:
          `Opened ${found}`
      };

    }

  }

  return {
    success: false,
    message:
      `Project not found: ${projectName}`
  };

}

module.exports = {
  openApp,
  openWebsite,
  searchGoogle,
  findProjectAndOpenVSCode
};