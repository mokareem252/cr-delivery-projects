const { app, BrowserWindow, Tray, Menu, ipcMain, Notification, nativeImage, session, shell } = require('electron');
const path = require('path');
const fs = require('fs');

const DASH_URL = 'https://dashboard.cr7-delivery.com/orders';
const PARTITION = 'persist:cr_dash';

// Lower RAM/GPU footprint on weak Core i3 / 4GB DDR3 machines while keeping Tray audio & timers reliable
app.commandLine.appendSwitch('disable-features', 'CalculateNativeWinOcclusion');
app.commandLine.appendSwitch('disable-background-timer-throttling');
app.commandLine.appendSwitch('disable-renderer-backgrounding');
app.commandLine.appendSwitch('js-flags', '--max-old-space-size=256');

let mainWindow = null;
let tray = null;
let isQuitting = false;
let lastNotifyAt = 0;

const NOTIFY_COOLDOWN_MS = 25000;
const startHidden = process.argv.includes('--hidden');

// Single instance lock so only 1 lightweight copy runs
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    focusMainWindow();
  });
}

function focusMainWindow() {
  if (!mainWindow) return;
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.setAlwaysOnTop(false);
  mainWindow.show();
  mainWindow.focus();
}

function loadAppIcon(fileName) {
  const p = path.join(__dirname, fileName);
  if (fs.existsSync(p)) return nativeImage.createFromPath(p);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect width="32" height="32" rx="8" fill="#4c1d95"/><circle cx="16" cy="16" r="8" fill="#a3e635"/></svg>`;
  return nativeImage.createFromBuffer(Buffer.from(svg));
}

function injectOverlay(win) {
  try {
    const cssPath = path.join(__dirname, 'overlay.css');
    const jsPath = path.join(__dirname, 'overlay.js');
    if (fs.existsSync(cssPath)) {
      win.webContents.insertCSS(fs.readFileSync(cssPath, 'utf8')).catch(() => {});
    }
    if (fs.existsSync(jsPath)) {
      win.webContents.executeJavaScript(fs.readFileSync(jsPath, 'utf8'), true).catch(() => {});
    }
  } catch (err) {
    console.error('Overlay inject failed:', err);
  }
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1240,
    height: 780,
    minWidth: 920,
    minHeight: 600,
    show: !startHidden,
    alwaysOnTop: false,
    title: 'CR Dash board',
    icon: loadAppIcon('icon.png'),
    backgroundColor: '#0b0b0f',
    autoHideMenuBar: true,
    webPreferences: {
      partition: PARTITION,
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      spellcheck: false,
      backgroundThrottling: false // Keeps repeating order sound & live socket running in background/Tray!
    }
  });

  const sess = session.fromPartition(PARTITION);
  sess.setPermissionRequestHandler((_wc, permission, cb) => {
    cb(permission === 'notifications' || permission === 'media');
  });

  // Open external links (Google Maps, tel:, etc.) in system default browser instead of blank Electron popup
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url && !url.startsWith('https://dashboard.cr7-delivery.com')) {
      shell.openExternal(url).catch(() => {});
      return { action: 'deny' };
    }
    return { action: 'allow' };
  });

  mainWindow.loadURL(DASH_URL);

  mainWindow.webContents.on('did-finish-load', () => injectOverlay(mainWindow));
  mainWindow.webContents.on('did-navigate-in-page', () => injectOverlay(mainWindow));
  mainWindow.webContents.on('did-fail-load', (_e, code, _desc, _url, isMainFrame) => {
    if (!isMainFrame || code === -3) return;
    const offlinePage = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><title>CR Dash board — غير متصل</title><style>body{margin:0;height:100vh;background:#0b0b0f;color:#f4f4f6;font-family:Segoe UI,Tahoma,sans-serif;display:flex;align-items:center;justify-content:center;text-align:center}.card{background:#13131a;border:1px solid rgba(244,63,94,.4);border-radius:18px;padding:30px;max-width:380px}h2{margin:0 0 8px}p{color:#a1a1aa;font-size:13px;line-height:1.6}button{margin-top:14px;width:100%;height:40px;border:0;border-radius:10px;background:#a3e635;color:#0b1402;font-weight:800;cursor:pointer}</style></head><body><div class="card"><h2>لا يوجد اتصال بالإنترنت</h2><p>تأكد من الشبكة واضغط إعادة المحاولة لفتح CR Dash board.</p><button onclick="location.href='${DASH_URL}'">إعادة المحاولة</button></div></body></html>`;
    mainWindow.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(offlinePage));
  });

  // Always keep running in background when user clicks X
  mainWindow.on('close', (e) => {
    if (!isQuitting) {
      e.preventDefault();
      mainWindow.setAlwaysOnTop(false);
      mainWindow.hide();
      if (Notification.isSupported()) {
        const n = new Notification({
          title: 'CR Dash board يعمل في الخلفية',
          body: 'هيفضل شغال من غير ما يغطي على الكاشير، وأول ما ييجي أوردر هيرن ويبعتلك إشعار.',
          icon: loadAppIcon('icon.png'),
          silent: true
        });
        n.on('click', () => focusMainWindow());
        n.show();
      }
    }
  });
}

function getAutoStartEnabled() {
  try {
    return !!app.getLoginItemSettings({ path: process.execPath, args: ['--hidden'] }).openAtLogin;
  } catch {
    return true;
  }
}

function buildTrayMenu() {
  return Menu.buildFromTemplate([
    { label: 'فتح CR Dash board', click: () => focusMainWindow() },
    { label: 'تحديث الطلبات', click: () => { mainWindow?.webContents.reload(); } },
    { type: 'separator' },
    {
      label: 'تشغيل تلقائي مع الويندوز',
      type: 'checkbox',
      checked: getAutoStartEnabled(),
      click: (item) => {
        try {
          app.setLoginItemSettings({
            openAtLogin: item.checked,
            path: process.execPath,
            args: ['--hidden']
          });
        } catch {}
      }
    },
    { type: 'separator' },
    { label: 'إغلاق نهائي (إيقاف التنبيهات)', click: () => { isQuitting = true; app.quit(); } }
  ]);
}

function createTray() {
  tray = new Tray(loadAppIcon('tray-icon.png'));
  tray.setToolTip('CR Dash board — جاهز لاستقبال الطلبات');
  tray.setContextMenu(buildTrayMenu());
  tray.on('click', () => {
    if (!mainWindow) return;
    if (mainWindow.isVisible() && !mainWindow.isMinimized()) {
      mainWindow.focus();
    } else {
      focusMainWindow();
    }
  });
}

// NEVER force window Always-On-Top or steal focus from the restaurant cashier app!
// Keep repeating sound alive in background + flash taskbar + show clickable Windows Notification.
ipcMain.on('cr-dash:urgent-alert', (_event, payload = {}) => {
  if (!mainWindow) return;
  const { title = 'طلب جديد في CR Delivery!', body = 'اضغط هنا لفتح الطلب وقبوله الآن', forceToast = false } = payload;

  mainWindow.setAlwaysOnTop(false);
  if (mainWindow.isVisible()) {
    mainWindow.flashFrame(true);
  }

  const now = Date.now();
  if (Notification.isSupported() && (forceToast || now - lastNotifyAt >= NOTIFY_COOLDOWN_MS)) {
    lastNotifyAt = now;
    const notif = new Notification({
      title,
      body,
      icon: loadAppIcon('icon.png'),
      urgency: 'critical',
      silent: true // Audio is looped reliably by overlay.js with the user's chosen tone & volume
    });
    notif.on('click', () => focusMainWindow());
    notif.show();
  }
});

ipcMain.on('cr-dash:clear-alert', () => {
  if (!mainWindow) return;
  lastNotifyAt = 0;
  mainWindow.flashFrame(false);
  mainWindow.setAlwaysOnTop(false);
});

ipcMain.on('cr-dash:update-badge', (_event, payload = {}) => {
  if (!tray) return;
  const n = payload.newCount || 0;
  const c = payload.confirmedCount || 0;
  tray.setToolTip(n > 0 || c > 0
    ? `CR Dash board — جديد: ${n} | بانتظار التحضير: ${c}`
    : 'CR Dash board — لا توجد طلبات منتظرة'
  );
});

ipcMain.handle('cr-dash:info', () => ({ version: app.getVersion() }));

app.whenReady().then(() => {
  // Auto-launch silently in background on Windows startup so orders always ring
  try {
    app.setLoginItemSettings({
      openAtLogin: true,
      path: process.execPath,
      args: ['--hidden']
    });
  } catch {}

  createWindow();
  createTray();
});

app.on('before-quit', () => { isQuitting = true; });
