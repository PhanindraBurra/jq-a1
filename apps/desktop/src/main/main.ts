import { app, BrowserWindow, ipcMain } from 'electron';
import * as path from 'path';

let mainWindow: BrowserWindow | null = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1366,
    height: 800,
    minWidth: 1200,
    minHeight: 700,
    title: 'QuarryBooks — Official Accounting & Inventory (Application A)',
    webPreferences: {
      preload: path.join(__dirname, '../preload/preload.js'),
      contextIsolation: true, // OWASP ASVS Level 2
      nodeIntegration: false, // OWASP ASVS Level 2
      sandbox: true,          // OWASP ASVS Level 2
      webSecurity: true,
      allowRunningInsecureContent: false
    }
  });

  // Security: Block any external window creation attempts
  mainWindow.webContents.setWindowOpenHandler(() => {
    return { action: 'deny' };
  });

  // Security: Prevent arbitrary URL navigation
  mainWindow.webContents.on('will-navigate', (event, navigationUrl) => {
    const parsedUrl = new URL(navigationUrl);
    const isAllowed =
      parsedUrl.protocol === 'file:' ||
      (parsedUrl.hostname === 'localhost' && parsedUrl.port === '5173');
    if (!isAllowed) {
      event.preventDefault();
    }
  });

  const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged;
  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// Security: Typed, validated IPC handlers
ipcMain.handle('app:get-version', () => {
  return app.getVersion();
});

ipcMain.handle('app:get-api-url', () => {
  return process.env.VITE_API_URL || 'http://localhost:4000/api';
});

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
