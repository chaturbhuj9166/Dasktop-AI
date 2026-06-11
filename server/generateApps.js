const fs = require("fs");
const path = require("path");
const ws = require("windows-shortcuts");

const startMenuPaths = [
  "C:\\ProgramData\\Microsoft\\Windows\\Start Menu\\Programs",
  `${process.env.APPDATA}\\Microsoft\\Windows\\Start Menu\\Programs`
];

function scan(dir, results = []) {
  try {
    const files = fs.readdirSync(dir);

    for (const file of files) {
      const fullPath = path.join(dir, file);

      try {
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
          scan(fullPath, results);
        } else if (file.endsWith(".lnk")) {
          results.push(fullPath);
        }
      } catch {}
    }
  } catch {}

  return results;
}

const shortcuts = [];

for (const dir of startMenuPaths) {
  shortcuts.push(...scan(dir));
}

const apps = {};
let processed = 0;

for (const shortcut of shortcuts) {
  ws.query(shortcut, (err, options) => {

    processed++;

    if (!err && options?.target) {

      const appName = path
        .basename(shortcut, ".lnk")
        .toLowerCase()
        .trim();

      apps[appName] = options.target;
    }

    if (processed === shortcuts.length) {

      fs.writeFileSync(
        "apps.json",
        JSON.stringify(apps, null, 2)
      );

      console.log(
        `✅ Saved ${Object.keys(apps).length} apps to apps.json`
      );
    }
  });
}