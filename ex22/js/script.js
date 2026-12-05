const toggle = document.getElementById("theme-toggle");
const status = document.getElementById("theme-status");
toggle.addEventListener("click", () => {
  const dark = document.body.classList.toggle("toi");
  toggle.setAttribute("aria-checked", String(dark));
  status.textContent = dark
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG (đang tắt).";
});
