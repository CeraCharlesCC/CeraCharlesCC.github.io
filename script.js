const projectRow = document.querySelector(".project-row");
const scrollButtons = document.querySelectorAll("[data-scroll]");

scrollButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (!projectRow) return;

    const direction = button.dataset.scroll === "left" ? -1 : 1;
    const amount = Math.max(projectRow.clientWidth * 0.82, 320);

    projectRow.scrollBy({
      left: direction * amount,
      behavior: "smooth",
    });
  });
});
