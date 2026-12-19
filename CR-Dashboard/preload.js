const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('crDash', {
  triggerAlert: (payload) => ipcRenderer.send('cr-dash:urgent-alert', payload),
  clearAlert: () => ipcRenderer.send('cr-dash:clear-alert'),
  updateBadge: (payload) => ipcRenderer.send('cr-dash:update-badge', payload),
  getAppInfo: () => ipcRenderer.invoke('cr-dash:info')
});
