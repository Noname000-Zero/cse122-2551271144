const form = document.querySelector("form");
const ids = ["full-name", "email", "password", "confirmation"];
const fields = Object.fromEntries(
  ids.map((id) => [id, document.getElementById(id)]),
);
const touched = new Set();
let submitted = false;
const status = document.getElementById("form-status");
function errorFor(id) {
  const value = fields[id].value;
  if (id === "full-name")
    return [...value.trim()].length >= 2
      ? ""
      : "Họ và tên phải có ít nhất 2 ký tự.";
  if (id === "email")
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
      ? ""
      : "Email không hợp lệ: cần tên, @ và tên miền đầy đủ.";
  if (id === "password")
    return [...value].length >= 6 ? "" : "Mật khẩu phải có ít nhất 6 ký tự.";
  if (!value) return "Vui lòng nhập lại mật khẩu.";
  return value === fields.password.value ? "" : "Mật khẩu xác nhận không khớp.";
}
function validate(id) {
  const error = errorFor(id),
    input = fields[id],
    message = document.getElementById(id + "-message");
  input.classList.toggle("loi", Boolean(error));
  input.classList.toggle("ok", !error);
  input.setAttribute("aria-invalid", String(Boolean(error)));
  message.className = "tb " + (error ? "loi" : "ok");
  message.textContent = error ? "✗ " + error : "✓ Hợp lệ";
  return !error;
}
for (const id of ids)
  fields[id].addEventListener("input", () => {
    touched.add(id);
    status.hidden = true;
    status.textContent = "";
    validate(id);
    if (
      id === "password" &&
      (submitted || touched.has("confirmation") || fields.confirmation.value)
    )
      validate("confirmation");
  });
form.addEventListener("submit", (event) => {
  event.preventDefault();
  submitted = true;
  const valid = ids.map(validate);
  status.hidden = !valid.every(Boolean);
  status.textContent = valid.every(Boolean)
    ? "Dữ liệu hợp lệ. Biểu mẫu thực hành chưa tạo tài khoản hoặc gửi dữ liệu tới máy chủ."
    : "";
  if (!valid.every(Boolean)) fields[ids[valid.indexOf(false)]].focus();
});
