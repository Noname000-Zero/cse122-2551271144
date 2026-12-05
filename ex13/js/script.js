(() => {
  if (window.cse122Clock) {
    window.cse122Clock.start();
    return;
  }
  const hasImageAssets = true;
  const clock = document.querySelector(".clock");
  const digits = [...clock.querySelectorAll(".digit")];
  const greeting = document.getElementById("greeting");
  let intervalId = null;
  if (hasImageAssets) {
    for (const slot of digits) {
      const img = document.createElement("img");
      img.width = 64;
      img.height = 100;
      img.alt = "0";
      slot.replaceChildren(img);
    }
    for (const slot of clock.querySelectorAll(".colon")) {
      const img = document.createElement("img");
      img.src = "images/colon.gif";
      img.alt = ":";
      img.width = 24;
      img.height = 100;
      slot.replaceChildren(img);
    }
  }
  function update() {
    const now = new Date();
    const h = now.getHours(),
      m = now.getMinutes(),
      s = now.getSeconds();
    const values = [
      Math.floor(h / 10),
      h % 10,
      Math.floor(m / 10),
      m % 10,
      Math.floor(s / 10),
      s % 10,
    ];
    values.forEach((n, i) => {
      if (hasImageAssets) {
        const img = digits[i].firstElementChild;
        const src = "images/0" + n + ".gif";
        if (img.getAttribute("src") !== src) img.src = src;
        img.alt = String(n);
      } else digits[i].textContent = String(n);
    });
    clock.setAttribute(
      "aria-label",
      [h, m, s].map((n) => String(n).padStart(2, "0")).join(":"),
    );
    greeting.textContent =
      h < 12 ? "Chào buổi sáng" : h < 18 ? "Chào buổi chiều" : "Chào buổi tối";
  }
  function start() {
    if (intervalId !== null) return;
    update();
    intervalId = setInterval(update, 1000);
  }
  function stop() {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }
  window.cse122Clock = { start, stop };
  window.addEventListener("pagehide", stop);
  window.addEventListener("pageshow", start);
  start();
})();
