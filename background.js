// Function to update the badge with tab and window counts
async function updateBadge() {
  try {
    // Get all tabs and windows
    const tabs = await chrome.tabs.query({});
    const windows = await chrome.windows.getAll();

    // Prepare the badge text: "Tabs/Windows"
    const badgeText = `${tabs.length}/${windows.length}`;

    // Update the badge text
    chrome.action.setBadgeText({ text: badgeText });

    // Optionally set a color for the badge
    chrome.action.setBadgeBackgroundColor({ color: "#76b3f5" });
  } catch (error) {
    console.error("Error updating badge:", error);
  }
}

// Listen for tab and window events to update the badge
chrome.tabs.onCreated.addListener(updateBadge);
chrome.tabs.onRemoved.addListener(updateBadge);
chrome.windows.onCreated.addListener(updateBadge);
chrome.windows.onRemoved.addListener(updateBadge);

// Update the badge on extension load
updateBadge();
