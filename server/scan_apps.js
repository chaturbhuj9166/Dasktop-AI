const fs = require("fs");
const path = require("path");

const startMenu =
  "C:\\ProgramData\\Microsoft\\Windows\\Start Menu\\Programs";

function scan(dir, result = []) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const fullPath = path.join(dir, file);

    try {
      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        scan(fullPath, result);
      } else if (file.endsWith(".lnk")) {
        result.push(fullPath);
      }
    } catch {}
  }

  return result;
}

const apps = scan(startMenu);

console.log(apps);