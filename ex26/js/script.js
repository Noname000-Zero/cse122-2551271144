const form = document.querySelector("form");
const result = document.getElementById("registration-result");
function clearResult() {
  result.hidden = true;
  result.textContent = "";
}
function checkBlank(input) {
  input.setCustomValidity(input.value.trim() ? "" : "Vui lòng nhập thông tin.");
}
for (const id of ["full-name", "student-id"])
  document
    .getElementById(id)
    .addEventListener("input", (event) => checkBlank(event.target));
form.addEventListener("input", clearResult);
form.addEventListener("change", clearResult);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  for (const id of ["full-name", "student-id"])
    checkBlank(document.getElementById(id));
  form.classList.add("was-validated");
  if (!form.checkValidity()) {
    clearResult();
    form.querySelector(":invalid").focus();
    return;
  }
  const data = new FormData(form);
  result.textContent =
    "Thông tin đăng ký hợp lệ: " +
    data.get("full-name").trim() +
    " — " +
    data.get("student-id").trim() +
    ", lớp " +
    data.get("class-name") +
    ", kỹ năng " +
    data.get("skill") +
    ". Đây là biểu mẫu thực hành, chưa gửi đăng ký tới máy chủ.";
  result.hidden = false;
});
form.addEventListener("reset", () => {
  form.classList.remove("was-validated");
  clearResult();
  for (const id of ["full-name", "student-id"])
    document.getElementById(id).setCustomValidity("");
});
