const dialog = document.getElementById("assignment-dialog");
const form = document.getElementById("assignment-form");
const nameInput = document.getElementById("assignment-name");
const error = document.getElementById("assignment-error");
function showSection(id) {
  document
    .querySelectorAll(".detail-panel")
    .forEach((panel) => (panel.hidden = panel.id !== id));
  document.querySelectorAll(".sidebar .nav-link").forEach((link) => {
    const active = link.hash === "#" + id;
    link.classList.toggle("active", active);
    link.classList.toggle("bg-primary", active);
    link.classList.toggle("text-white", active);
    link.classList.toggle("rounded", active);
    link.classList.toggle("text-white-50", !active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}
document
  .querySelectorAll(".sidebar a")
  .forEach((link) =>
    link.addEventListener("click", () => showSection(link.hash.slice(1))),
  );
window.addEventListener("hashchange", () => {
  if (
    ["overview", "students", "assignments", "reports"].includes(
      location.hash.slice(1),
    )
  )
    showSection(location.hash.slice(1));
});
if (location.hash)
  showSection(
    ["overview", "students", "assignments", "reports"].includes(
      location.hash.slice(1),
    )
      ? location.hash.slice(1)
      : "overview",
  );
document.getElementById("add-assignment").addEventListener("click", () => {
  form.reset();
  error.textContent = "";
  dialog.showModal();
  nameInput.focus();
});
document
  .getElementById("cancel-assignment")
  .addEventListener("click", () => dialog.close());
nameInput.addEventListener("input", () => {
  error.textContent = "";
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  if (!name) {
    error.textContent = "Vui lòng nhập tên bài tập, không chỉ khoảng trắng.";
    nameInput.focus();
    return;
  }
  const item = document.createElement("li");
  item.className = "list-group-item";
  item.textContent = name;
  document.getElementById("assignment-list").append(item);
  document.getElementById("no-assignments").hidden = true;
  showSection("assignments");
  location.hash = "assignments";
  dialog.close();
});
