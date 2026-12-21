
const specialties = document.querySelectorAll(".specialty-box li");

specialties.forEach(function (item) {
  item.tabIndex = 0;

  item.addEventListener("click", function () {
    item.classList.toggle("selected");
  });

  item.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      item.classList.toggle("selected");
    }
  });
});

