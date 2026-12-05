const form = document.getElementById("calendar-form");
const fields = ["day", "month", "year"].map((id) =>
  document.getElementById(id),
);
const error = document.getElementById("date-error");
const formatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });
function greeting() {
  const h = new Date().getHours();
  document.getElementById("greeting").textContent =
    h < 12 ? "Chào buổi sáng!" : h < 18 ? "Chào buổi chiều!" : "Chào buổi tối!";
}
function makeDate(year, month, day) {
  const date = new Date(year, month - 1, day);
  if (year < 100) date.setFullYear(year);
  return date;
}
function showDate(date) {
  const box = document.getElementById("calendar-result");
  box.querySelector(".year").textContent = date.getFullYear();
  box.querySelector(".month").textContent = "Tháng " + (date.getMonth() + 1);
  box.querySelector(".day").textContent = date.getDate();
  const weekday = formatter.format(date);
  box.querySelector(".weekday").textContent =
    weekday.charAt(0).toLocaleUpperCase("vi-VN") + weekday.slice(1);
  greeting();
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const [day, month, year] = fields.map((e) => Number(e.value));
  const invalid = fields.map(
    (e, i) =>
      !e.value.trim() ||
      !Number.isInteger(Number(e.value)) ||
      Number(e.value) < 1 ||
      Number(e.value) > [31, 12, 9999][i],
  );
  fields.forEach((e, i) => e.setAttribute("aria-invalid", String(invalid[i])));
  if (invalid.some(Boolean)) {
    error.hidden = false;
    error.textContent =
      "Vui lòng nhập ngày 1–31, tháng 1–12 và năm 1–9999 bằng số nguyên.";
    fields[invalid.indexOf(true)].focus();
    return;
  }
  const date = makeDate(year, month, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    fields[0].setAttribute("aria-invalid", "true");
    error.hidden = false;
    error.textContent = "Ngày không tồn tại trong tháng/năm đã chọn.";
    fields[0].focus();
    return;
  }
  error.hidden = true;
  showDate(date);
});
for (const input of fields)
  input.addEventListener("input", () => {
    input.removeAttribute("aria-invalid");
    error.hidden = true;
  });
const now = new Date();
fields[0].value = now.getDate();
fields[1].value = now.getMonth() + 1;
fields[2].value = now.getFullYear();
showDate(now);
