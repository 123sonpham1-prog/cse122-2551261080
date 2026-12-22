document.querySelectorAll(".image-card").forEach(function (card) {
  const caption = card.querySelector("figcaption");
  
  card.tabIndex = 0;
  if (caption) {
    card.setAttribute("aria-label", caption.textContent.trim());
  }
});
