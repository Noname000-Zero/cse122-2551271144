document.getElementById("md").addEventListener("show.bs.modal", (event) => {
  const card = event.relatedTarget.closest(".card");
  document.getElementById("modal-title").textContent =
    card.querySelector(".card-title").textContent;
  document.getElementById("modal-description").textContent =
    card.querySelector(".card-text").textContent;
  const img = document.getElementById("modal-image"),
    source = card.querySelector("img");
  img.src = source.getAttribute("src");
  img.alt = source.alt;
});
