const form = document.querySelector(".entry-bar");
const input = document.getElementById("new-task");
const list = document.getElementById("task-list");
const footer = document.querySelector(".list-footer");
const error = document.getElementById("task-error");
let nextId = 4;
let tasks = [
  { id: 1, name: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, name: "Làm bài tập CSS Grid", done: false },
  { id: 3, name: "Quay video OBS nộp bài", done: false },
];
function count() {
  footer.textContent =
    "Còn " + tasks.filter((t) => !t.done).length + " việc chưa hoàn thành";
}
function toggle(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;
  task.done = !task.done;
  const row = list.querySelector('[data-id="' + id + '"]');
  row.classList.toggle("done", task.done);
  row.querySelector("input").checked = task.done;
  count();
}
function render() {
  list.replaceChildren();
  for (const task of tasks) {
    const row = document.createElement("li");
    row.dataset.id = task.id;
    row.classList.toggle("done", task.done);
    const check = document.createElement("input");
    check.type = "checkbox";
    check.className = "task-check";
    check.checked = task.done;
    check.setAttribute("aria-label", "Hoàn thành: " + task.name);
    check.addEventListener("change", () => toggle(task.id));
    const name = document.createElement("span");
    name.className = "task-name";
    name.textContent = task.name;
    const del = document.createElement("button");
    del.type = "button";
    del.className = "delete-task";
    del.textContent = "Xoá";
    del.setAttribute("aria-label", "Xoá: " + task.name);
    del.addEventListener("click", () => {
      const index = tasks.findIndex((t) => t.id === task.id);
      tasks = tasks.filter((t) => t.id !== task.id);
      render();
      const remaining = list.querySelectorAll(".task-check");
      if (remaining.length)
        remaining[Math.min(index, remaining.length - 1)].focus();
      else input.focus();
    });
    row.addEventListener("click", (event) => {
      if (event.target.closest("button,input")) return;
      toggle(task.id);
    });
    row.append(check, name, del);
    list.append(row);
  }
  if (!tasks.length) {
    const empty = document.createElement("li");
    empty.className = "empty-list";
    empty.textContent = "Chưa có công việc.";
    list.append(empty);
  }
  count();
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = input.value.trim();
  if (!name) {
    error.hidden = false;
    error.textContent = "Vui lòng nhập tên công việc, không chỉ khoảng trắng.";
    input.focus();
    return;
  }
  tasks.push({ id: nextId++, name, done: false });
  input.value = "";
  error.hidden = true;
  render();
  input.focus();
});
input.addEventListener("input", () => {
  error.hidden = true;
});
render();
