const formThem = document.getElementById("form-them");
const oNhap = document.getElementById("o-nhap");
const danhSachEl = document.getElementById("danh-sach");
const chanTrangEl = document.getElementById("chan-trang");

let congViec = [
  { ten: "Đọc chương HTML5 cơ bản", hoanThanh: true },
  { ten: "Làm bài tập CSS Grid", hoanThanh: false },
  { ten: "Quay video OBS nộp bài", hoanThanh: false }
];

function capNhatChanTrang() {
  const soChuaXong = congViec.filter(function (viec) {
    return !viec.hoanThanh;
  }).length;
  chanTrangEl.textContent = "Còn " + soChuaXong + " việc chưa hoàn thành";
}

function veDanhSach() {
  danhSachEl.innerHTML = "";

  congViec.forEach(function (viec, viTri) {
    const li = document.createElement("li");
    if (viec.hoanThanh) {
      li.classList.add("done");
    }

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";
    oKiem.setAttribute("aria-hidden", "true");

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    li.addEventListener("click", function () {
      viec.hoanThanh = !viec.hoanThanh;
      veDanhSach();
    });

    nutXoa.addEventListener("click", function (event) {
      event.stopPropagation();
      congViec.splice(viTri, 1);
      veDanhSach();
    });

    li.appendChild(oKiem);
    li.appendChild(tenViec);
    li.appendChild(nutXoa);
    danhSachEl.appendChild(li);
  });

  capNhatChanTrang();
}

formThem.addEventListener("submit", function (event) {
  event.preventDefault();

  const tenViec = oNhap.value.trim();
  if (!tenViec) {
    oNhap.focus();
    return;
  }

  congViec.push({ ten: tenViec, hoanThanh: false });
  oNhap.value = "";
  oNhap.focus();
  veDanhSach();
});

veDanhSach();
