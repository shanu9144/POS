const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('pos', {
  readScale: () => ipcRenderer.invoke('scale:read'),
  onOnlineStatus: (cb) => {
    ipcRenderer.on('network:status', (_e, status) => cb(status));
  }
});


