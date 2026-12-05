const carousel = bootstrap.Carousel.getOrCreateInstance(
  document.getElementById("trinh"),
  { ride: false, pause: false },
);
carousel.cycle();
const pause = document.getElementById("carousel-pause");
pause.addEventListener("click", () => {
  const stopped = pause.getAttribute("aria-pressed") !== "true";
  pause.setAttribute("aria-pressed", String(stopped));
  pause.textContent = stopped ? "Tiếp tục trình chiếu" : "Tạm dừng trình chiếu";
  if (stopped) carousel.pause();
  else carousel.cycle();
});
