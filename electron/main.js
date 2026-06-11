const {
  app,
  BrowserWindow,
  globalShortcut,
  ipcMain
} = require("electron");

const path = require("path");
const { spawn } = require("child_process");

let win;

function createWindow() {

  win = new BrowserWindow({
    width: 1000,
    height: 620,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    resizable: false,
    show: true,

    webPreferences: {
      preload: path.join(__dirname, "preload.js")
    }
  });

  win.loadFile(
    path.join(__dirname, "index.html")
  );

  // X button par close mat karo
  win.on("close", (e) => {

    if (!app.isQuiting) {

      e.preventDefault();

      win.hide();
    }
  });

}

app.whenReady().then(() => {

  // Windows startup
  app.setLoginItemSettings({
    openAtLogin: true
  });

  ipcMain.on("hide-window", () => {

  if (win) {
    win.hide();
  }

});

  // Backend auto start
  spawn(
    "node",
    [path.join(__dirname, "../server/index.js")],
    {
      shell: true,
      detached: true
    }
  );

  createWindow();

const registered = globalShortcut.register(
  "CommandOrControl+Shift+P",
  () => {

    console.log("PREM Shortcut Pressed");

    if (win.isVisible()) {

      win.hide();

    } else {

      win.show();

      win.focus();

      win.restore();

      win.moveTop();

      win.webContents.send("focus-input");

    }

  }
);

console.log("Shortcut Registered:", registered);

});

app.on("will-quit", () => {

  globalShortcut.unregisterAll();

});