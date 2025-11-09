// Background service worker for screenshot capture

// Listen for extension icon click
chrome.action.onClicked.addListener((tab) => {
  captureScreenshot();
});

// Listen for keyboard shortcut
chrome.commands.onCommand.addListener((command) => {
  if (command === 'capture-visible') {
    captureScreenshot();
  }
});

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'captureVisible') {
    captureScreenshot();
  } else if (request.action === 'captureFullPage') {
    captureFullPage();
  }
});

// Capture visible area
async function captureScreenshot() {
  try {
    const dataUrl = await chrome.tabs.captureVisibleTab(null, {
      format: 'png',
      quality: 100
    });

    // Open mockup generator with screenshot
    openMockupGenerator(dataUrl);
  } catch (error) {
    console.error('Screenshot capture failed:', error);
  }
}

// Capture full page (scroll and stitch)
async function captureFullPage() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    // Inject content script to get page dimensions
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      function: () => ({
        width: document.documentElement.scrollWidth,
        height: document.documentElement.scrollHeight,
        scrollY: window.scrollY
      })
    });

    // For now, just capture visible area
    // Full page stitching would require more complex implementation
    captureScreenshot();
  } catch (error) {
    console.error('Full page capture failed:', error);
  }
}

// Open mockup generator with screenshot data
function openMockupGenerator(dataUrl) {
  // Get the extension URL for the mockup generator
  const mockupUrl = chrome.runtime.getURL('index.html');

  // Store screenshot data
  chrome.storage.local.set({ screenshot: dataUrl }, () => {
    // Open mockup generator in new tab
    chrome.tabs.create({ url: mockupUrl });
  });
}
