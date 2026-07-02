document.addEventListener("DOMContentLoaded", () => {
  chrome.tabs.query({}, (tabs) => {
    document.getElementById("count").textContent = tabs.length;
  });
});
