    const tieuDeModal = document.getElementById("tieu-de-modal");
    const noiDungModal = document.getElementById("noi-dung-modal");

    document.querySelectorAll('[data-bs-target="#md"]').forEach(function (nut) {
      nut.addEventListener("click", function () {
        tieuDeModal.textContent = nut.dataset.title || "Chi tiết địa danh";
        noiDungModal.textContent = nut.dataset.detail || "";
      });
    });
