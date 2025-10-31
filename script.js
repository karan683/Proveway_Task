const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  card.addEventListener("click", () => {
    cards.forEach((c) => {
      if (c !== card) {
        c.classList.remove("active");
        const input = c.querySelector(".check");
        if (input) {
          input.checked = false;
          input.style.background = "white";
        }
      }
    });

    const isActive = card.classList.toggle("active");
    const checkbox = card.querySelector(".check");

    if (checkbox) {
      checkbox.checked = isActive;
      checkbox.style.background = isActive
        ? "radial-gradient(circle at center, pink 50%, white 51%)"
        : "white";
    }
  });
});
