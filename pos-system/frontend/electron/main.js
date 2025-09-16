const { app, BrowserWindow, ipcMain, net } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  const url = process.env.VITE_DEV_SERVER_URL || `file://${path.join(__dirname, '../dist/index.html')}`;
  win.loadURL(url);

  // Broadcast network status
  const sendStatus = () => {
    const request = net.request('https://www.google.com');
    request.on('response', () => win.webContents.send('network:status', true));
    request.on('error', () => win.webContents.send('network:status', false));
    request.end();
  };
  setInterval(sendStatus, 10000);
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// Mock scale read; replace with serialport integration in production
ipcMain.handle('scale:read', async () => {
  const weight = (Math.random() * 2).toFixed(3); // kg
  return { unit: 'kg', value: Number(weight) };
});


