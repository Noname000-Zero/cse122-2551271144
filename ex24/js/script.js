const dialog = document.getElementById("plan-dialog");
for (const button of document.querySelectorAll("[data-plan]")) {
  button.addEventListener("click", () => {
    const card = button.closest(".plan");
    document.getElementById("plan-title").textContent =
      "Gói " + button.dataset.plan;
    document.getElementById("plan-summary").textContent =
      card.querySelector(".price").textContent +
      " — " +
      [...card.querySelectorAll("li")].map((e) => e.textContent).join(" · ");
    dialog.showModal();
  });
}
