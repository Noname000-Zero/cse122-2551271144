const image = document.getElementById("effect-image");
const buttons = [...document.querySelectorAll("[data-effect]")];
for (const button of buttons) {
  button.addEventListener("click", () => {
    image.className = "effect-" + button.dataset.effect;
    for (const item of buttons) {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    }
  });
}
