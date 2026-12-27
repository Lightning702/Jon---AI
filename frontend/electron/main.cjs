const {
  app,
  BrowserWindow,
  ipcMain,
  shell,
  dialog,
  globalShortcut,
  Tray,
  Menu,
  screen,
  session,
  nativeImage,
} = require("electron");
const path = require("node:path");
const fs = require("node:fs");
const { spawn, spawnSync } = require("node:child_process");
const crypto = require("node:crypto");

const isDev = !app.isPackaged;
const BACKEND_PORTS = [8756, 8758, 8759, 8760];
let mainWindow = null;
let petWindow = null;
let quickWindow = null;
let quickWriteWindow = null;
let privateWindow = null;
const PRIVATE_PARTITION = "jon-privat";
const API_BASE = "http://127.0.0.1:8756/api";
let backendProcess = null;
let tray = null;
let quitting = false;
let angemeldet = false;

let jonToken = "";
let backendErreichbar = false;

function tokenCandidates() {
  const list = [];
  if (process.resourcesPath) {
    list.push(
      path.join(process.resourcesPath, "jon-backend", "data", "access.token")
    );
    list.push(path.join(process.resourcesPath, "backend", "data", "access.token"));
  }
  const local = process.env.LOCALAPPDATA;
  if (local) list.push(path.join(local, "Jon", "data", "access.token"));
  list.push(path.join(app.getPath("home"), ".jon", "data", "access.token"));
  return list;
}

function readTokenFile(file) {
  try {
    const value = fs.readFileSync(file, "utf-8").trim();
    return value || "";
  } catch (e) {
    return "";
  }
}

function ensureToken() {
  if (jonToken) return jonToken;
  if (process.env.JON_TOKEN && process.env.JON_TOKEN.trim()) {
    jonToken = process.env.JON_TOKEN.trim();
    return jonToken;
  }
  for (const file of tokenCandidates()) {
    const value = readTokenFile(file);
    if (value) {
      jonToken = value;
      return jonToken;
    }
  }
  jonToken = crypto.randomBytes(32).toString("base64url");
  const target = tokenCandidates().find((file) =>
    file.includes(path.join("Jon", "data"))
  );
  if (target) {
    try {
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, jonToken + String.fromCharCode(10), "utf-8");
    } catch (e) {}
  }
  process.env.JON_TOKEN = jonToken;
  return jonToken;
}

function verteileToken(value) {
  for (const win of BrowserWindow.getAllWindows()) {
    if (!win.isDestroyed() && win.webContents) {
      win.webContents.send("jon:token", value);
    }
  }
}

async function refreshToken() {
  const vorher = ensureToken();
  let antwort = null;
  try {
    antwort = await fetch(`${API_BASE}/health`, {
      signal: AbortSignal.timeout(4000),
    });
  } catch (e) {
    return vorher;
  }
  if (!antwort || !antwort.ok) return vorher;
  backendErreichbar = true;
  let info = null;
  try {
    info = await antwort.json();
  } catch (e) {
    return vorher;
  }
  const datei = info && typeof info.token_file === "string" ? info.token_file : "";
  if (!datei) return vorher;
  const value = readTokenFile(datei);
  if (!value || value === vorher) return vorher;
  jonToken = value;
  process.env.JON_TOKEN = value;
  verteileToken(value);
  return value;
}

async function tokenAbgleich() {
  for (let versuch = 0; versuch < 30; versuch += 1) {
    const vorher = jonToken;
    const jetzt = await refreshToken();
    if (jetzt && jetzt !== vorher) return;
    if (backendErreichbar) return;
    await new Promise((r) => setTimeout(r, 1000));
  }
}

async function apiFetch(pfad, init) {
  const ziel = `${API_BASE}${pfad}`;
  const bauen = (wert) => {
    const headers = Object.assign({}, (init && init.headers) || {});
    if (wert) headers["X-Jon-Token"] = wert;
    return Object.assign({}, init, { headers });
  };
  const antwort = await fetch(ziel, bauen(ensureToken()));
  if (antwort.status !== 401) return antwort;
  const frisch = await refreshToken();
  if (!frisch) return antwort;
  return fetch(ziel, bauen(frisch));
}

function tokenArgs() {
  return ["--jon-token=" + ensureToken()];
}

function createQuickAsk() {
  const area = screen.getPrimaryDisplay().workArea;
  const w = 680;
  const h = 520;
  quickWindow = new BrowserWindow({
    width: w,
    height: h,
    x: area.x + Math.round((area.width - w) / 2),
    y: area.y + 120,
    frame: false,
    transparent: true,
    resizable: false,
    skipTaskbar: true,
    alwaysOnTop: true,
    hasShadow: false,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "quickaskPreload.cjs"),
      additionalArguments: tokenArgs(),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  quickWindow.setAlwaysOnTop(true, "screen-saver");
  quickWindow.setVisibleOnAllWorkspaces(true);
  quickWindow.loadFile(path.join(__dirname, "quickask.html"));
  quickWindow.on("blur", () => {
    if (quickWindow && quickWindow.isVisible()) quickWindow.hide();
  });
  quickWindow.on("closed", () => {
    quickWindow = null;
  });
}

function createQuickWrite() {
  quickWriteWindow = new BrowserWindow({
    width: 300,
    height: 260,
    frame: false,
    transparent: true,
    resizable: false,
    skipTaskbar: true,
    alwaysOnTop: true,
    focusable: false,
    hasShadow: false,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "quickwritePreload.cjs"),
      additionalArguments: tokenArgs(),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  quickWriteWindow.setAlwaysOnTop(true, "screen-saver");
  quickWriteWindow.setVisibleOnAllWorkspaces(true);
  quickWriteWindow.loadFile(path.join(__dirname, "quickwrite.html"));
  quickWriteWindow.on("closed", () => {
    quickWriteWindow = null;
  });
}

async function openQuickWrite() {
  if (!quickWriteWindow) createQuickWrite();
  const point = screen.getCursorScreenPoint();
  const display = screen.getDisplayNearestPoint(point);
  const x = Math.min(point.x + 8, display.workArea.x + display.workArea.width - 300);
  const y = Math.min(point.y + 8, display.workArea.y + display.workArea.height - 260);
  quickWriteWindow.setPosition(Math.round(x), Math.round(y));
  quickWriteWindow.showInactive();
  let data = { error: "Kein Text markiert." };
  try {
    const res = await apiFetch("/quickwrite/grab");
    data = await res.json();
    if (!res.ok) data = { error: data.detail || "Kein Text markiert." };
  } catch (e) {
    data = { error: "Backend nicht erreichbar." };
  }
  if (quickWriteWindow) quickWriteWindow.webContents.send("quickwrite:data", data);
}

async function readAloudSelection() {
  let text = "";
  try {
    const res = await apiFetch("/quickwrite/grab");
    const data = await res.json();
    if (res.ok && data.text) text = String(data.text).trim();
  } catch (e) {}
  if (!text) return;
  if (!petWindow) createPet();
  else petWindow.show();
  if (petWindow) petWindow.webContents.send("pet:read", text.slice(0, 4000));
}

ipcMain.handle("quickwrite:apply", async (_e, mode) => {
  let result = { ok: false, error: "Fehlgeschlagen." };
  try {
    const res = await apiFetch("/quickwrite/apply", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode }),
    });
    const data = await res.json();
    result = res.ok ? { ok: true } : { ok: false, error: data.detail || "Fehlgeschlagen." };
  } catch (e) {
    result = { ok: false, error: "Backend nicht erreichbar." };
  }
  if (quickWriteWindow) quickWriteWindow.webContents.send("quickwrite:result", result);
  return result;
});

ipcMain.handle("quickwrite:hide", () => quickWriteWindow && quickWriteWindow.hide());

function toggleQuickAsk() {
  if (!quickWindow) createQuickAsk();
  if (quickWindow.isVisible()) {
    quickWindow.hide();
    return;
  }
  quickWindow.show();
  quickWindow.focus();
  quickWindow.webContents.send("quickask:focus");
}

function createPet() {
  if (petWindow) {
    petWindow.show();
    return;
  }
  const area = screen.getPrimaryDisplay().workAreaSize;
  const w = 320;
  const h = 360;
  petWindow = new BrowserWindow({
    width: w,
    height: h,
    x: area.width - w - 24,
    y: area.height - h - 12,
    frame: false,
    transparent: true,
    resizable: false,
    skipTaskbar: true,
    alwaysOnTop: true,
    hasShadow: false,
    focusable: true,
    webPreferences: {
      preload: path.join(__dirname, "petPreload.cjs"),
      additionalArguments: tokenArgs(),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  petWindow.setAlwaysOnTop(true, "screen-saver");
  petWindow.setVisibleOnAllWorkspaces(true);
  petWindow.setIgnoreMouseEvents(true, { forward: true });
  petWindow.loadFile(path.join(__dirname, "pet.html"));
  petWindow.on("closed", () => {
    petWindow = null;
  });
  startPetRoam();
}

let roamOn = false;
let roamAsleep = false;
let roamTarget = null;
let roamStarted = false;
async function refreshRoamState() {
  try {
    const s = await (await apiFetch("/settings")).json();
    roamOn = s.pet_roam === true;
  } catch (e) {
    roamOn = false;
  }
  try {
    const idle = Number((await (await apiFetch("/system/idle")).json()).seconds || 0);
    roamAsleep = idle > 300;
  } catch (e) {
    roamAsleep = false;
  }
}
function startPetRoam() {
  if (roamStarted) return;
  roamStarted = true;
  refreshRoamState();
  setInterval(refreshRoamState, 4000);
  setInterval(() => {
    if (!petWindow || !petWindow.isVisible() || !roamOn || roamAsleep) return;
    const area = screen.getPrimaryDisplay().workAreaSize;
    const b = petWindow.getBounds();
    const y = area.height - b.height - 12;
    if (roamTarget === null || Math.abs(b.x - roamTarget) < 6) {
      roamTarget = Math.round(Math.random() * (area.width - b.width - 40)) + 20;
    }
    const nx = b.x + Math.sign(roamTarget - b.x) * Math.min(3, Math.abs(roamTarget - b.x));
    petWindow.setBounds({ x: Math.round(nx), y, width: b.width, height: b.height });
  }, 45);
}

function togglePet() {
  if (petWindow && petWindow.isVisible()) petWindow.hide();
  else createPet();
}

async function quitJon() {
  if (quitting) return;
  quitting = true;
  for (const win of BrowserWindow.getAllWindows()) {
    if (!win.isDestroyed() && win.webContents) {
      win.webContents.send("jon:quitting");
    }
  }
  await askBackendToStop();
  stopBackend();
  for (const win of BrowserWindow.getAllWindows()) {
    if (!win.isDestroyed()) win.destroy();
  }
  if (tray && !tray.isDestroyed()) {
    tray.destroy();
    tray = null;
  }
  app.quit();
}

function hideWindow() {
  if (mainWindow && !mainWindow.isDestroyed()) mainWindow.hide();
}

function toggleWindow() {
  if (!mainWindow) return;
  if (mainWindow.isVisible() && !mainWindow.isMinimized() && mainWindow.isFocused()) {
    mainWindow.hide();
    return;
  }
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.show();
  mainWindow.focus();
}

function resolvePython() {
  if (process.env.JON_PYTHON) return process.env.JON_PYTHON.trim().split(/\s+/);
  const candidates =
    process.platform === "win32"
      ? [["py", "-3"], ["python"], ["python3"]]
      : [["python3"], ["python"]];
  for (const parts of candidates) {
    try {
      const probe = spawnSync(parts[0], [...parts.slice(1), "-c", "import sys"], {
        stdio: "ignore",
        windowsHide: true,
      });
      if (probe.status === 0) return parts;
    } catch (e) {}
  }
  return process.platform === "win32" ? ["python"] : ["python3"];
}

function runProcess(cmd, args, opts) {
  return new Promise((resolve) => {
    let child;
    try {
      child = spawn(cmd, args, opts);
    } catch (e) {
      resolve(1);
      return;
    }
    child.on("error", () => resolve(1));
    child.on("close", (code) => resolve(code == null ? 1 : code));
  });
}

async function startBackend() {
  if (!app.isPackaged) return;
  const logDir = app.getPath("userData");
  let out = "ignore";
  try {
    fs.mkdirSync(logDir, { recursive: true });
    out = fs.openSync(path.join(logDir, "backend.log"), "a");
  } catch (e) {}

  const bundledExe = path.join(
    process.resourcesPath,
    "jon-backend",
    "jon-backend.exe"
  );
  if (fs.existsSync(bundledExe)) {
    backendProcess = spawn(bundledExe, [], {
      cwd: path.dirname(bundledExe),
      env: {
        ...process.env,
        JON_PARENT_PID: String(process.pid),
        JON_TOKEN: ensureToken(),
      },
      stdio: ["ignore", out, out],
      windowsHide: true,
    });
    backendProcess.on("error", () => {});
    backendProcess.on("exit", () => {
      backendProcess = null;
    });
    return;
  }

  const backendDir = path.join(process.resourcesPath, "backend");
  if (!fs.existsSync(backendDir)) return;
  const py = resolvePython();
  const cmd = py[0];
  const pre = py.slice(1);
  const env = {
    ...process.env,
    JON_PARENT_PID: String(process.pid),
    JON_TOKEN: ensureToken(),
  };
  delete env.ELECTRON_RUN_AS_NODE;
  delete env.NODE_OPTIONS;
  const depCheck =
    "import fastapi,uvicorn,sqlalchemy,openai,anthropic,httpx,pydantic_settings,speech_recognition,pyautogui,pygetwindow,pyperclip,pypdf,cv2,edge_tts,cryptography,paho.mqtt.client";
  const ok = await runProcess(cmd, [...pre, "-c", depCheck], {
    cwd: backendDir,
    env,
    stdio: "ignore",
    windowsHide: true,
  });
  if (ok !== 0) {
    const req = path.join(backendDir, "requirements.txt");
    await runProcess(
      cmd,
      [...pre, "-m", "pip", "install", "--user", "--disable-pip-version-check", "-r", req],
      { cwd: backendDir, env, stdio: ["ignore", out, out], windowsHide: true }
    );
  }
  backendProcess = spawn(cmd, [...pre, "-m", "app.main"], {
    cwd: backendDir,
    env,
    stdio: ["ignore", out, out],
    windowsHide: true,
  });
  backendProcess.on("error", () => {});
  backendProcess.on("exit", () => {
    backendProcess = null;
  });
}

function clearPrivateData() {
  try {
    const ses = session.fromPartition(PRIVATE_PARTITION);
    void ses.clearStorageData();
    void ses.clearCache();
    void ses.clearAuthCache();
    void ses.clearHostResolverCache();
    void ses.clearCodeCaches({});
  } catch {}
}

function openPrivateInApp() {
  if (!mainWindow) createWindow();
  if (!mainWindow) return;
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.show();
  mainWindow.focus();
  const send = () => mainWindow.webContents.send("jon:open-private");
  if (mainWindow.webContents.isLoading()) {
    mainWindow.webContents.once("did-finish-load", send);
  } else {
    send();
  }
}

function openPrivateBrowser() {
  if (privateWindow) {
    if (privateWindow.isMinimized()) privateWindow.restore();
    privateWindow.show();
    privateWindow.focus();
    return;
  }
  const ses = session.fromPartition(PRIVATE_PARTITION);
  ses.setPermissionRequestHandler((_wc, _permission, cb) => cb(false));
  privateWindow = new BrowserWindow({
    width: 1200,
    height: 820,
    minWidth: 720,
    minHeight: 480,
    backgroundColor: "#0a0a0e",
    frame: false,
    icon: path.join(__dirname, "icon.png"),
    webPreferences: {
      preload: path.join(__dirname, "privatePreload.cjs"),
      additionalArguments: tokenArgs(),
      contextIsolation: true,
      nodeIntegration: false,
      webviewTag: true,
    },
  });
  privateWindow.loadFile(path.join(__dirname, "private-browser.html"));
  privateWindow.on("closed", () => {
    privateWindow = null;
    clearPrivateData();
  });
}

app.on("web-contents-created", (_event, contents) => {
  if (contents.getType() !== "webview") return;
  contents.setWindowOpenHandler(({ url }) => {
    const host = contents.hostWebContents;
    if (
      host &&
      privateWindow &&
      !privateWindow.isDestroyed() &&
      host.id === privateWindow.webContents.id &&
      /^https?:/i.test(url)
    ) {
      host.send("private:open-tab", url);
    }
    return { action: "deny" };
  });
  contents.on("will-navigate", (event, url) => {
    if (!/^(https?|about):/i.test(url)) event.preventDefault();
  });
});

function designSymbolOrdner() {
  return path.join(app.getPath("userData"), "design-symbol");
}

function designSymbolAktuell() {
  try {
    const name = fs.readFileSync(path.join(designSymbolOrdner(), "aktuell.txt"), "utf8").trim();
    if (!/^jon-[0-9a-f]{12}$/.test(name)) return "";
    const basis = path.join(designSymbolOrdner(), name);
    return fs.existsSync(basis + ".png") && fs.existsSync(basis + ".ico") ? basis : "";
  } catch {
    return "";
  }
}

function fensterSymbol() {
  const basis = designSymbolAktuell();
  return basis ? basis + ".png" : path.join(__dirname, "icon.png");
}

function alsIco(bild) {
  const groessen = [16, 24, 32, 48, 64, 128, 256];
  const teile = groessen.map((g) => bild.resize({ width: g, height: g, quality: "best" }).toPNG());
  const kopf = Buffer.alloc(6 + 16 * teile.length);
  kopf.writeUInt16LE(0, 0);
  kopf.writeUInt16LE(1, 2);
  kopf.writeUInt16LE(teile.length, 4);
  let versatz = kopf.length;
  teile.forEach((daten, i) => {
    const g = groessen[i] >= 256 ? 0 : groessen[i];
    const stelle = 6 + i * 16;
    kopf.writeUInt8(g, stelle);
    kopf.writeUInt8(g, stelle + 1);
    kopf.writeUInt16LE(1, stelle + 4);
    kopf.writeUInt16LE(32, stelle + 6);
    kopf.writeUInt32LE(daten.length, stelle + 8);
    kopf.writeUInt32LE(versatz, stelle + 12);
    versatz += daten.length;
  });
  return Buffer.concat([kopf, ...teile]);
}

function jonVerknuepfungen() {
  if (process.platform !== "win32" || !app.isPackaged) return [];
  const exe = path.resolve(app.getPath("exe")).toLowerCase();
  const appData = app.getPath("appData");
  const ordner = [
    app.getPath("desktop"),
    path.join(appData, "Microsoft", "Windows", "Start Menu", "Programs"),
    path.join(appData, "Microsoft", "Internet Explorer", "Quick Launch", "User Pinned", "TaskBar"),
  ];
  const gefunden = [];
  for (const verzeichnis of ordner) {
    let namen = [];
    try {
      namen = fs.readdirSync(verzeichnis);
    } catch {
      continue;
    }
    for (const name of namen) {
      if (!name.toLowerCase().endsWith(".lnk")) continue;
      const datei = path.join(verzeichnis, name);
      try {
        const info = shell.readShortcutLink(datei);
        if (info.target && path.resolve(info.target).toLowerCase() === exe) gefunden.push({ datei, icon: info.icon || "" });
      } catch {}
    }
  }
  return gefunden;
}

function verknuepfungenSymbol(symbol) {
  const eigenerOrdner = path.resolve(designSymbolOrdner()).toLowerCase();
  for (const { datei, icon } of jonVerknuepfungen()) {
    const bisher = icon ? path.resolve(icon).toLowerCase() : "";
    if (symbol) {
      if (bisher === path.resolve(symbol).toLowerCase()) continue;
    } else if (!bisher.startsWith(eigenerOrdner)) {
      continue;
    }
    try {
      shell.writeShortcutLink(datei, "update", { icon: symbol || app.getPath("exe"), iconIndex: 0 });
    } catch {}
  }
}

function designSymbolAufraeumen(ordner, behalten) {
  try {
    const dateien = fs
      .readdirSync(ordner)
      .filter((name) => /^jon-[0-9a-f]{12}\.(png|ico)$/.test(name) && !name.startsWith(behalten))
      .map((name) => ({ name, zeit: fs.statSync(path.join(ordner, name)).mtimeMs }))
      .sort((a, b) => b.zeit - a.zeit);
    for (const alt of dateien.slice(10)) fs.rmSync(path.join(ordner, alt.name), { force: true });
  } catch {}
}

function designSymbolSetzen(daten) {
  const ordner = designSymbolOrdner();
  fs.mkdirSync(ordner, { recursive: true });
  const praefix = "data:image/png;base64,";
  if (typeof daten === "string" && daten.startsWith(praefix) && daten.length < 4000000) {
    const png = Buffer.from(daten.slice(praefix.length), "base64");
    const bild = nativeImage.createFromBuffer(png);
    if (bild.isEmpty()) return { ok: false, error: "Das Symbol ist leer." };
    const name = "jon-" + crypto.createHash("sha1").update(png).digest("hex").slice(0, 12);
    const basis = path.join(ordner, name);
    if (!fs.existsSync(basis + ".png")) fs.writeFileSync(basis + ".png", png);
    if (!fs.existsSync(basis + ".ico")) fs.writeFileSync(basis + ".ico", alsIco(bild));
    fs.writeFileSync(path.join(ordner, "aktuell.txt"), name);
    designSymbolAufraeumen(ordner, name);
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.setIcon(bild);
    verknuepfungenSymbol(basis + ".ico");
    return { ok: true };
  }
  const hatteEigenes = !!designSymbolAktuell();
  fs.writeFileSync(path.join(ordner, "aktuell.txt"), "");
  if (hatteEigenes && mainWindow && !mainWindow.isDestroyed()) mainWindow.setIcon(path.join(__dirname, "icon.png"));
  if (hatteEigenes) verknuepfungenSymbol("");
  return { ok: true };
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 840,
    minWidth: 960,
    minHeight: 640,
    backgroundColor: "#050506",
    show: false,
    frame: false,
    titleBarStyle: "hidden",
    icon: fensterSymbol(),
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      additionalArguments: tokenArgs(),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.once("ready-to-show", () => mainWindow.show());

  mainWindow.on("close", (event) => {
    if (quitting) return;
    event.preventDefault();
    void quitJon();
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    void adresseOeffnen(url);
    return { action: "deny" };
  });

  mainWindow.webContents.on("render-process-gone", () => {
    if (quitting || !mainWindow || mainWindow.isDestroyed()) return;
    mainWindow.reload();
  });

  if (isDev) {
    const devUrl = "http://127.0.0.1:5173";
    let versuche = 0;
    mainWindow.webContents.on("did-fail-load", (_event, _code, _desc, url) => {
      if (quitting || !mainWindow || mainWindow.isDestroyed()) return;
      if (url && !url.startsWith(devUrl)) return;
      versuche += 1;
      if (versuche === 5) mainWindow.show();
      if (versuche > 40) return;
      setTimeout(() => {
        if (!quitting && mainWindow && !mainWindow.isDestroyed()) {
          void mainWindow.loadURL(devUrl);
        }
      }, 700);
    });
    void mainWindow.loadURL(devUrl);
  } else {
    mainWindow.loadFile(path.join(__dirname, "..", "dist", "index.html"));
  }
}

ipcMain.handle("dialog:openFolder", async () => {
  if (!mainWindow) return null;
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ["openDirectory"],
  });
  if (result.canceled || result.filePaths.length === 0) return null;
  return result.filePaths[0];
});

ipcMain.handle("shell:openVscode", (_event, folder) => {
  if (!folder) return false;
  const cmd = process.platform === "win32" ? "code.cmd" : "code";
  try {
    spawn(cmd, [folder], { detached: true, stdio: "ignore", shell: true }).unref();
    return true;
  } catch {
    return false;
  }
});

ipcMain.handle("window:minimize", () => mainWindow && mainWindow.minimize());
ipcMain.handle("window:maximize", () => {
  if (!mainWindow) return;
  if (mainWindow.isMaximized()) mainWindow.unmaximize();
  else mainWindow.maximize();
});
ipcMain.handle("window:close", async () => {
  await quitJon();
});
ipcMain.handle("window:hide", () => hideWindow());

ipcMain.handle("update:install", async (_event, installerPath) => {
  const file = String(installerPath || "").trim();
  if (!file || !/^[A-Za-z]:\\.*Jon-Setup.*\.exe$/i.test(file)) {
    return { ok: false, error: "Unerwarteter Pfad zum Installationsprogramm." };
  }
  if (!fs.existsSync(file)) {
    return { ok: false, error: "Das Installationsprogramm wurde nicht gefunden." };
  }
  const options = {
    type: "question",
    buttons: ["Jetzt aktualisieren", "Abbrechen"],
    defaultId: 0,
    cancelId: 1,
    title: "Jon aktualisieren",
    message: "Jon schliesst sich und installiert die neue Version.",
    detail:
      "Deine Chats, Konten und Einstellungen bleiben erhalten. Nach der " +
      "Installation startet Jon von selbst wieder.",
  };
  const answer =
    mainWindow && !mainWindow.isDestroyed()
      ? await dialog.showMessageBox(mainWindow, options)
      : await dialog.showMessageBox(options);
  if (answer.response !== 0) return { ok: false, error: "Abgebrochen." };

  try {
    spawn(file, [], { detached: true, stdio: "ignore" }).unref();
  } catch (e) {
    return { ok: false, error: "Das Installationsprogramm liess sich nicht starten." };
  }
  setTimeout(() => void quitJon(), 900);
  return { ok: true };
});
ipcMain.handle("auth:token", async () => refreshToken());
ipcMain.handle("design:icon", (_event, daten) => {
  try {
    return designSymbolSetzen(daten);
  } catch (fehler) {
    return { ok: false, error: String(fehler && fehler.message ? fehler.message : fehler) };
  }
});
ipcMain.handle("private:open", () => openPrivateBrowser());
ipcMain.handle("private:open-in-app", () => openPrivateInApp());
ipcMain.handle("private:minimize", () => privateWindow && privateWindow.minimize());
ipcMain.handle("private:maximize", () => {
  if (!privateWindow) return;
  if (privateWindow.isMaximized()) privateWindow.unmaximize();
  else privateWindow.maximize();
});
ipcMain.handle("private:close", () => privateWindow && privateWindow.close());
ipcMain.handle("private:clear", () => clearPrivateData());

ipcMain.handle("quickask:hide", () => quickWindow && quickWindow.hide());
ipcMain.handle("pet:toggle", () => togglePet());
ipcMain.handle("pet:show", () => createPet());
let petCaptureRestore = null;
ipcMain.handle("pet:prepareScreen", async (event) => {
  if (!petWindow || event.sender !== petWindow.webContents) return false;
  petWindow.hide();
  if (petCaptureRestore) clearTimeout(petCaptureRestore);
  petCaptureRestore = setTimeout(() => { if (petWindow && !petWindow.isDestroyed()) petWindow.showInactive(); }, 75000);
  await new Promise((resolve) => setTimeout(resolve, 250));
  return true;
});
ipcMain.handle("pet:restoreScreen", (event) => {
  if (!petWindow || event.sender !== petWindow.webContents) return;
  if (petCaptureRestore) clearTimeout(petCaptureRestore);
  petCaptureRestore = null;
  petWindow.showInactive();
});
ipcMain.handle("pet:hide", () => petWindow && petWindow.hide());
  let petDrag = null;
  const finishPetDrag = () => {
    if (!petDrag) return;
    clearInterval(petDrag.timer);
    petDrag.window.removeListener("closed", finishPetDrag);
    const moved = petDrag.moved;
    petDrag = null;
    if (petWindow && !petWindow.isDestroyed()) {
      const [x, y] = petWindow.getPosition();
      const [width, height] = petWindow.getSize();
      const area = screen.getDisplayNearestPoint(screen.getCursorScreenPoint()).workArea;
      const point = require("./petPosition.cjs").clampPosition({ x, y }, { width, height }, area);
      petWindow.setPosition(point.x, point.y);
    }
    return moved;
  };
  ipcMain.handle("pet:beginDrag", (event) => {
    if (!petWindow || event.sender !== petWindow.webContents) return;
    finishPetDrag();
    const cursor = screen.getCursorScreenPoint();
    const [x, y] = petWindow.getPosition();
    const offset = { x: cursor.x - x, y: cursor.y - y };
    const started = Date.now();
    petDrag = { window: petWindow, moved: 0, timer: setInterval(() => {
      if (!petWindow || petWindow.isDestroyed() || Date.now() - started > 60000) { finishPetDrag(); return; }
      const next = screen.getCursorScreenPoint();
      petDrag.moved = Math.max(petDrag.moved, Math.hypot(next.x - cursor.x, next.y - cursor.y));
      const point = require("./petPosition.cjs").dragPosition(next, offset);
      petWindow.setPosition(point.x, point.y);
    }, 16) };
    petWindow.once("closed", finishPetDrag);
  });
  ipcMain.handle("pet:endDrag", (event) => {
    if (!petWindow || event.sender !== petWindow.webContents) return 0;
    return finishPetDrag() || 0;
  });
ipcMain.handle("pet:setIgnore", (_event, ignore) => {
  if (petWindow) petWindow.setIgnoreMouseEvents(!!ignore, { forward: true });
});
ipcMain.handle("app:show", () => {
  if (!mainWindow) createWindow();
  else {
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.show();
    mainWindow.focus();
  }
});
ipcMain.handle("app:flash", () => {
  if (!mainWindow) return;
  if (!mainWindow.isFocused()) {
    mainWindow.flashFrame(true);
    if (!mainWindow.isVisible()) mainWindow.show();
  }
});
ipcMain.handle("app:focus", () => {
  if (!mainWindow) return;
  mainWindow.flashFrame(false);
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.show();
  mainWindow.focus();
});
ipcMain.handle("startup:get", () => app.getLoginItemSettings().openAtLogin);
ipcMain.handle("startup:set", (_event, enabled) => {
  app.setLoginItemSettings({ openAtLogin: !!enabled });
  return !!enabled;
});

function istEigeneSeite(url) {
  try {
    const ziel = new URL(url);
    if (ziel.protocol === "file:") return true;
    if (!/^https?:$/.test(ziel.protocol)) return true;
    const lokal = ["127.0.0.1", "localhost", "::1"];
    if (!lokal.includes(ziel.hostname)) return false;
    return ["8756", "5173", "8758", ""].includes(ziel.port);
  } catch {
    return false;
  }
}

const spielfenster = new Map();

function spielAdresse(url) {
  try {
    const ziel = new URL(url);
    const id = ziel.searchParams.get("jonspiel") || "";
    if (ziel.protocol !== "http:" || ziel.hostname !== "127.0.0.1" || !/^[a-z0-9_-]{2,40}$/.test(id)) return null;
    return { id, herkunft: ziel.origin };
  } catch {
    return null;
  }
}

function spielOeffnen(url, spiel) {
  const offen = spielfenster.get(spiel.id);
  if (offen && !offen.isDestroyed()) {
    if (offen.isMinimized()) offen.restore();
    offen.show();
    offen.focus();
    if (!offen.webContents.getURL().startsWith(spiel.herkunft + "/")) void offen.loadURL(url);
    return;
  }
  const fenster = new BrowserWindow({
    width: 1440,
    height: 860,
    minWidth: 960,
    minHeight: 600,
    backgroundColor: "#0e1730",
    autoHideMenuBar: true,
    icon: fensterSymbol(),
    webPreferences: {
      partition: `persist:spiel-${spiel.id}`,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  spielfenster.set(spiel.id, fenster);
  fenster.setMenu(null);
  fenster.maximize();
  fenster.webContents.session.setPermissionRequestHandler((_wc, recht, cb, d) => {
    if (recht === "pointerLock" || recht === "fullscreen" || recht === "clipboard-sanitized-write") return cb(true);
    const arten = (d && d.mediaTypes) || [];
    cb(recht === "media" && arten.length > 0 && arten.every((x) => x === "audio") && String((d && d.requestingUrl) || "").startsWith(spiel.herkunft + "/"));
  });
  fenster.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  fenster.webContents.on("will-navigate", (event, ziel) => {
    if (!ziel.startsWith(spiel.herkunft + "/")) event.preventDefault();
  });
  fenster.webContents.on("before-input-event", (event, taste) => {
    if (taste.type !== "keyDown" || taste.key !== "F11") return;
    event.preventDefault();
    fenster.setFullScreen(!fenster.isFullScreen());
  });
  fenster.on("closed", () => spielfenster.delete(spiel.id));
  void fenster.loadURL(url);
}

async function adresseOeffnen(url) {
  if (!url) return;
  const spiel = spielAdresse(url);
  if (spiel) {
    spielOeffnen(url, spiel);
    return;
  }
  if (istEigeneSeite(url)) {
    shell.openExternal(url);
    return;
  }
  try {
    const antwort = await apiFetch("/browser/oeffnen", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
    if (antwort.ok) return;
  } catch {}
  shell.openExternal(url);
}

function portabelInstalliert() {
  if (!app.isPackaged || process.platform !== "win32") return false;
  const pfad = app.getPath("exe").toLowerCase();
  return !pfad.includes("\program files") && !pfad.includes("\appdata\local\programs");
}

function verknuepfungPfad() {
  return path.join(app.getPath("desktop"), "Jon.lnk");
}

function verknuepfungAnlegen() {
  const ziel = app.getPath("exe");
  const ordner = path.dirname(ziel);
  const symbolPfad = path.join(ordner, "resources", "icon.ico");
  const symbol = fs.existsSync(symbolPfad) ? symbolPfad : ziel;
  const ergebnis = shell.writeShortcutLink(verknuepfungPfad(), "create", {
    target: ziel,
    cwd: ordner,
    icon: symbol,
    iconIndex: 0,
    description: "Jon - dein KI-Assistent",
  });
  if (ergebnis) {
    try {
      shell.writeShortcutLink(
        path.join(app.getPath("appData"), "Microsoft", "Windows", "Start Menu", "Programs", "Jon.lnk"),
        "create",
        { target: ziel, cwd: ordner, icon: symbol, iconIndex: 0, description: "Jon" }
      );
    } catch {}
  }
  return ergebnis;
}

function merkerPfad() {
  return path.join(app.getPath("userData"), "verknuepfung-gefragt");
}

async function verknuepfungAnbieten() {
  if (!portabelInstalliert()) return;
  if (fs.existsSync(verknuepfungPfad())) return;
  if (fs.existsSync(merkerPfad())) return;
  const antwort = await dialog.showMessageBox({
    type: "question",
    buttons: ["Ja, bitte", "Nein danke"],
    defaultId: 0,
    cancelId: 1,
    title: "Jon einrichten",
    message: "Soll ich ein Jon-Symbol auf deinen Desktop legen?",
    detail:
      "Du hast die portable Fassung ohne Installer. Mit einem Desktop-Symbol " +
      "startest du Jon kuenftig mit einem Doppelklick.",
    checkboxLabel: "Nicht mehr fragen",
    checkboxChecked: false,
  });
  if (antwort.response === 0) {
    const geklappt = verknuepfungAnlegen();
    try {
      fs.writeFileSync(merkerPfad(), geklappt ? "angelegt" : "fehlgeschlagen");
    } catch {}
    if (!geklappt) {
      dialog.showMessageBox({
        type: "warning",
        title: "Jon einrichten",
        message: "Das Symbol liess sich nicht anlegen.",
        detail: "Du kannst Jon jederzeit sagen: leg mir ein Desktop-Symbol an.",
      });
    }
    return;
  }
  if (antwort.checkboxChecked) {
    try {
      fs.writeFileSync(merkerPfad(), "abgelehnt");
    } catch {}
  }
}

ipcMain.handle("jon:desktop-verknuepfung", () => {
  if (process.platform !== "win32") return { ok: false, grund: "nur unter Windows" };
  const ok = verknuepfungAnlegen();
  return { ok, pfad: ok ? verknuepfungPfad() : "" };
});


let privatWartend = new Map();
let privatSchleifeLaeuft = false;

function privatZiel() {
  if (privateWindow && !privateWindow.isDestroyed()) return privateWindow.webContents;
  return null;
}

function privatFensterOffen() {
  return !!privatZiel();
}

async function privatAusfuehren(auftrag) {
  if (auftrag.op === "close") {
    if (privateWindow && !privateWindow.isDestroyed()) privateWindow.close();
    return { ok: true, daten: { geschlossen: true } };
  }
  let ziel = privatZiel();
  if (!ziel) {
    openPrivateBrowser();
    await new Promise((r) => setTimeout(r, 1200));
    ziel = privatZiel();
  }
  if (!ziel) {
    return { ok: false, fehler: "Der private Browser liess sich nicht oeffnen." };
  }
  if (privateWindow && !privateWindow.isDestroyed()) {
    if (privateWindow.isMinimized()) privateWindow.restore();
    privateWindow.showInactive();
  }
  return await new Promise((fertig) => {
    const zeitgeber = setTimeout(() => {
      privatWartend.delete(auftrag.id);
      fertig({ ok: false, fehler: "Der private Browser hat nicht geantwortet." });
    }, 60000);
    privatWartend.set(auftrag.id, (antwort) => {
      clearTimeout(zeitgeber);
      fertig(antwort);
    });
    ziel.send("private:auftrag", auftrag);
  });
}

async function privatSchleife() {
  if (privatSchleifeLaeuft) return;
  privatSchleifeLaeuft = true;
  for (;;) {
    let auftrag = null;
    try {
      const antwort = await apiFetch(
        `/browser/privat/auftrag?warten=25&fenster=${privatFensterOffen() ? 1 : 0}`
      );
      if (antwort.ok) {
        const daten = await antwort.json();
        auftrag = daten && daten.auftrag;
      } else {
        await new Promise((r) => setTimeout(r, 3000));
      }
    } catch {
      await new Promise((r) => setTimeout(r, 3000));
    }
    if (!auftrag) continue;
    let ergebnis;
    try {
      ergebnis = await privatAusfuehren(auftrag);
    } catch (e) {
      ergebnis = { ok: false, fehler: String((e && e.message) || e) };
    }
    try {
      await apiFetch("/browser/privat/ergebnis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: auftrag.id,
          ok: !!ergebnis.ok,
          daten: ergebnis.daten || {},
          fehler: ergebnis.fehler || "",
          fenster: privatFensterOffen(),
        }),
      });
    } catch {}
  }
}

ipcMain.handle("private:ergebnis", (_event, antwort) => {
  const warten = privatWartend.get(antwort && antwort.id);
  if (!warten) return false;
  privatWartend.delete(antwort.id);
  warten(antwort);
  return true;
});


function trayVorAnmeldung() {
  if (!tray) return;
  tray.setContextMenu(
    Menu.buildFromTemplate([
      { label: "Jon öffnen", click: toggleWindow },
      { type: "separator" },
      { label: "Jon beenden", click: () => void quitJon() },
    ])
  );
}

function nachAnmeldung() {
  if (angemeldet || quitting) return;
  angemeldet = true;
  createPet();
  globalShortcut.register("Control+Alt+J", toggleWindow);
  globalShortcut.register("Control+Alt+K", togglePet);
  globalShortcut.register("Control+Alt+Space", toggleQuickAsk);
  globalShortcut.register("Control+Alt+H", () => void openQuickWrite());
  globalShortcut.register("Control+Alt+P", openPrivateInApp);
  globalShortcut.register("Control+Alt+V", () => void readAloudSelection());
  globalShortcut.register("Control+Alt+E", () => {
    if (mainWindow) {
      if (!mainWindow.isVisible()) mainWindow.show();
      mainWindow.focus();
      mainWindow.webContents.send("jon:explain-screen");
    }
  });
  if (!tray) return;
  tray.setContextMenu(
    Menu.buildFromTemplate([
      { label: "Jon öffnen/verstecken", click: toggleWindow },
      { label: "Schnellfrage (Strg+Alt+Leer)", click: toggleQuickAsk },
      { label: "Text verbessern (Strg+Alt+H)", click: () => void openQuickWrite() },
      {
        label: "Bildschirm erklären (Strg+Alt+E)",
        click: () => {
          if (mainWindow) {
            if (!mainWindow.isVisible()) mainWindow.show();
            mainWindow.focus();
            mainWindow.webContents.send("jon:explain-screen");
          }
        },
      },
      { label: "Mini Jon ein/aus", click: togglePet },
      { label: "Privater Browser (Strg+Alt+P)", click: openPrivateInApp },
      { type: "separator" },
      { label: "Fenster ausblenden (Jon laeuft weiter)", click: hideWindow },
      { label: "Jon beenden (auch das Backend)", click: () => void quitJon() },
    ])
  );
}

ipcMain.handle("anmeldung:ok", () => {
  nachAnmeldung();
  return true;
});

app.whenReady().then(() => {
  session.defaultSession.setPermissionRequestHandler((_wc, _permission, cb) => cb(true));
  if (app.isPackaged) {
    app.setLoginItemSettings({ openAtLogin: true });
  }
  createWindow();
  void startBackend();
  setTimeout(() => void verknuepfungAnbieten(), 4000);
  setTimeout(() => {
    const basis = designSymbolAktuell();
    if (basis) verknuepfungenSymbol(basis + ".ico");
  }, 9000);
  void tokenAbgleich();
  void privatSchleife();
  tray = new Tray(path.join(__dirname, "tray.png"));
  tray.setToolTip("Jon — Strg+Alt+J");
  trayVorAnmeldung();
  tray.on("click", toggleWindow);
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("before-quit", () => {
  quitting = true;
  globalShortcut.unregisterAll();
  clearPrivateData();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

function freeBackendPorts() {
  if (process.platform !== "win32") return 0;
  const ports = BACKEND_PORTS.join(",");
  const script =
    `$mine = ${process.pid}; $names = @('jon-backend','python','pythonw','py'); ` +
    `$pids = Get-NetTCPConnection -LocalPort ${ports} -State Listen ` +
    "-ErrorAction SilentlyContinue | " +
    "Select-Object -ExpandProperty OwningProcess -Unique; " +
    "$killed = 0; " +
    "foreach ($p in $pids) { " +
    "  if ($p -eq $mine -or $p -eq 0 -or $p -eq 4) { continue } " +
    "  $proc = Get-Process -Id $p -ErrorAction SilentlyContinue; " +
    "  if (-not $proc) { continue } " +
    "  if ($names -notcontains $proc.ProcessName) { continue } " +
    "  Stop-Process -Id $p -Force -ErrorAction SilentlyContinue; $killed++ " +
    "} " +
    "Write-Output $killed";
  try {
    const out = spawnSync(
      "powershell",
      ["-NoProfile", "-NonInteractive", "-Command", script],
      { windowsHide: true, timeout: 10000, encoding: "utf8" }
    );
    return parseInt(String(out.stdout || "0").trim(), 10) || 0;
  } catch (e) {
    return 0;
  }
}

function askBackendToStop() {
  return new Promise((resolve) => {
    const done = setTimeout(resolve, 2000);
    apiFetch("/system/shutdown", { method: "POST" })
      .then(() => {
        clearTimeout(done);
        setTimeout(resolve, 400);
      })
      .catch(() => {
        clearTimeout(done);
        resolve();
      });
  });
}

let backendStopped = false;
function closeBackendConsole() {
  if (process.platform !== "win32") return;
  const script =
    `$mine = ${process.pid}; ` +
    "$hits = Get-CimInstance Win32_Process | Where-Object { " +
    "  $_.CommandLine -and $_.ProcessId -ne $mine -and " +
    "  $_.Name -in @('cmd.exe','powershell.exe','conhost.exe','jon-backend.exe') -and " +
    "  ($_.CommandLine -match 'start-jon' -or $_.CommandLine -match 'jon-backend' -or " +
    "   $_.CommandLine -match 'app\.main' -or $_.CommandLine -match 'autostart-jon') }; " +
    "foreach ($h in $hits) { Stop-Process -Id $h.ProcessId -Force -ErrorAction SilentlyContinue }";
  try {
    spawnSync("powershell", ["-NoProfile", "-NonInteractive", "-Command", script], {
      windowsHide: true,
      timeout: 6000,
    });
  } catch (e) {}
}

function stopBackend() {
  if (backendStopped) return;
  backendStopped = true;
  const pid = backendProcess ? backendProcess.pid : 0;
  backendProcess = null;
  try {
    if (process.platform === "win32" && pid) {
      spawnSync("taskkill", ["/pid", String(pid), "/t", "/f"], {
        windowsHide: true,
      });
    } else if (pid) {
      process.kill(pid);
    }
  } catch (e) {}
  freeBackendPorts();
  closeBackendConsole();
}

app.on("before-quit", stopBackend);
app.on("quit", stopBackend);
