// Chrome Extension background.js - Opens the Kanban board in a dedicated tab or window on click
chrome.action.onClicked.addListener(async () => {
  // Check if a tab is already open
  const tabs = await chrome.tabs.query({ url: "*://*/*google-tasks-kanban*" });
  if (tabs.length > 0) {
    chrome.tabs.update(tabs[0].id, { active: true });
    chrome.windows.update(tabs[0].windowId, { focused: true });
  } else {
    // Open in dedicated window or new tab
    chrome.tabs.create({ url: chrome.runtime.getURL("index.html") });
  }
});
