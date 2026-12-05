document
  .getElementById("destination-detail")
  .addEventListener("show.bs.modal", (event) => {
    const card = event.relatedTarget.closest(".card");
    document.getElementById("detail-title").textContent =
      card.querySelector(".card-title").textContent;
    document.getElementById("detail-description").textContent =
      card.querySelector(".card-text").textContent;
    const image = document.getElementById("detail-image");
    image.src = card.querySelector("img").getAttribute("src");
    image.alt = card.querySelector("img").alt;
  });
