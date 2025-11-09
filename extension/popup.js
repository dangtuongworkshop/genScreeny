// Popup script

document.getElementById('captureVisible').addEventListener('click', () => {
  chrome.runtime.sendMessage({ action: 'captureVisible' });
  window.close();
});

document.getElementById('openGenerator').addEventListener('click', () => {
  const mockupUrl = chrome.runtime.getURL('index.html');
  chrome.tabs.create({ url: mockupUrl });
  window.close();
});
