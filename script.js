document.addEventListener("DOMContentLoaded", function () {

  // ===== TIMESTAMP =====
  const timeEl = document.querySelector('[data-testid="test-user-time"]');

  function updateTime() {
    timeEl.textContent = Date.now();
  }

  // Run once immediately on load
  updateTime();

  // Then update every 1000ms (1 second)
  setInterval(updateTime, 1000);

});