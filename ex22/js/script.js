const toggleSwitch = document.getElementById("toggle-switch");
const statusEl = document.getElementById("status");

function updateStatus() {
  const isDark = document.body.classList.contains("dark");
  toggleSwitch.setAttribute("aria-checked", String(isDark));
  toggleSwitch.setAttribute("aria-label", isDark ? "Tắt chế độ tối" : "Bật chế độ tối");
  if (isDark) {
    statusEl.textContent = "Đây là giao diện ở chế độ TỐI (đang bật).";
  } else {
    statusEl.textContent = "Đây là giao diện ở chế độ SÁNG (đang tắt).";
  }
}

toggleSwitch.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  updateStatus();
});

updateStatus();
