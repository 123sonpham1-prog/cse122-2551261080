const menuLinks = document.querySelectorAll(".menu a");

menuLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();

    menuLinks.forEach(function (otherLink) {
      otherLink.classList.remove("active");
      otherLink.removeAttribute("aria-current");
    });

    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  });
});
