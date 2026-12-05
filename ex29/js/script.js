const students = [
  ["2251172001", "Nguyễn Văn An", "64KTPM1", "8.6", "Đạt"],
  ["2251172002", "Trần Thị Bình", "64KTPM1", "7.9", "Đạt"],
  ["2251172003", "Lê Hoàng Cường", "64KTPM2", "6.5", "Đạt"],
  ["2251172004", "Phạm Minh Dũng", "64KTPM2", "4.2", "Thi lại"],
  ["2251172005", "Hoàng Thu Hà", "64CNTT1", "9.1", "Đạt"],
];
const pageSize = 2,
  totalPages = Math.ceil(students.length / pageSize);
let currentPage = 1;
const tbody = document.getElementById("students");
const buttons = [...document.querySelectorAll("[data-page]")];
function render() {
  tbody.replaceChildren();
  const start = (currentPage - 1) * pageSize;
  students.slice(start, start + pageSize).forEach((student, index) => {
    const row = document.createElement("tr");
    const number = document.createElement("th");
    number.scope = "row";
    number.textContent = String(start + index + 1);
    row.append(number);
    student.forEach((value, i) => {
      const cell = document.createElement("td");
      if (i === 4) {
        const badge = document.createElement("span");
        badge.className =
          "badge text-bg-" + (value === "Đạt" ? "success" : "warning");
        badge.textContent = value;
        cell.append(badge);
      } else cell.textContent = value;
      row.append(cell);
    });
    tbody.append(row);
  });
  for (const button of buttons) {
    const key = button.dataset.page;
    button.disabled =
      key === "prev"
        ? currentPage === 1
        : key === "next"
          ? currentPage === totalPages
          : false;
    button.closest("li").classList.toggle("disabled", button.disabled);
    const active = Number(key) === currentPage;
    button.closest("li").classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  }
  document.getElementById("page-summary").textContent =
    "Dữ liệu mẫu theo đề: " +
    students.length +
    " sinh viên · Hiển thị " +
    (start + 1) +
    "–" +
    Math.min(start + pageSize, students.length) +
    " · Trang " +
    currentPage +
    "/" +
    totalPages;
}
for (const button of buttons)
  button.addEventListener("click", () => {
    const key = button.dataset.page;
    const next =
      key === "prev"
        ? currentPage - 1
        : key === "next"
          ? currentPage + 1
          : Number(key);
    if (next < 1 || next > totalPages) return;
    currentPage = next;
    render();
  });
render();
