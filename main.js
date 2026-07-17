function countdown() {
  let i = 20;
  let show = document.querySelector("#pScript");
  show.textContent = i;
  let interval = setInterval(() => {
    i--;
    show.textContent = i;
    if (i === 0) {
      clearInterval(interval);
    }
  }, 330);
}

countdown();
