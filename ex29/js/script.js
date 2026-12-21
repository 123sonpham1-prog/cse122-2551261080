const pagination = document.querySelector(".pagination");
const pageItems = Array.from(pagination.querySelectorAll(".page-item"));
const prevItem = pageItems.find(function (item) {
  return item.textContent.trim() === "Trước";
});
const nextItem = pageItems.find(function (item) {
  return item.textContent.trim() === "Sau";
});
const numberItems = pageItems.filter(function (item) {
  return /^\d+$/.test(item.textContent.trim());
});
let currentPage = 1;

function updatePagination() {
  numberItems.forEach(function (item) {
    const pageNumber = Number(item.textContent.trim());
    const isActive = pageNumber === currentPage;

    item.classList.toggle("active", isActive);
    if (isActive) {
      item.setAttribute("aria-current", "page");
    } else {
      item.removeAttribute("aria-current");
    }
  });

  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === numberItems.length;
  const prevLink = prevItem.querySelector(".page-link");
  const nextLink = nextItem.querySelector(".page-link");

  prevItem.classList.toggle("disabled", isFirstPage);
  nextItem.classList.toggle("disabled", isLastPage);
  prevLink.setAttribute("aria-disabled", String(isFirstPage));
  nextLink.setAttribute("aria-disabled", String(isLastPage));
  prevLink.tabIndex = isFirstPage ? -1 : 0;
  nextLink.tabIndex = isLastPage ? -1 : 0;
}

pagination.addEventListener("click", function (event) {
  const link = event.target.closest(".page-link");
  if (!link) {
    return;
  }

  event.preventDefault();
  const item = link.closest(".page-item");
  if (item.classList.contains("disabled")) {
    return;
  }

  const label = item.textContent.trim();
  if (/^\d+$/.test(label)) {
    currentPage = Number(label);
  } else if (label === "Trước") {
    currentPage = Math.max(1, currentPage - 1);
  } else if (label === "Sau") {
    currentPage = Math.min(numberItems.length, currentPage + 1);
  }

  updatePagination();
});

updatePagination();
