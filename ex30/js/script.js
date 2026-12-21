const sidebarLinks = document.querySelectorAll(".sidebar .nav-link");

sidebarLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();

    sidebarLinks.forEach(function (otherLink) {
      otherLink.classList.remove("active", "bg-primary", "text-white");
      otherLink.classList.add("text-white-50");
    });

    link.classList.remove("text-white-50");
    link.classList.add("active", "bg-primary", "text-white");
  });
});

const addAssignmentBtn = document.querySelector(".main-content .btn-primary");
const mainHeader = document.querySelector(".main-content > div");

addAssignmentBtn.addEventListener("click", function () {
  let alertBox = document.getElementById("add-alert");

  if (!alertBox) {
    alertBox = document.createElement("div");
    alertBox.id = "add-alert";
    alertBox.className = "alert alert-success alert-dismissible fade show";
    alertBox.setAttribute("role", "alert");
    alertBox.innerHTML = 'Đã mở biểu mẫu thêm bài tập mới. <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Đóng"></button>';
    mainHeader.insertAdjacentElement("afterend", alertBox);
  }
});
