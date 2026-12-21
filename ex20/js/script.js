    const anhMinhHoa = document.getElementById("anh-minh-hoa");
    const cacNutHieuUng = document.querySelectorAll(".nut-hieu-ung");

    const HIEU_UNG = {
      "gray": { filter: "grayscale(1)" },
      "xray": { filter: "invert(1) grayscale(1) contrast(1.6)" },
      "invert": { filter: "invert(1)" },
      "fliph": { transform: "scaleX(-1)" },
      "flipv": { transform: "scaleY(-1)" },
      "glow": {
        filter: "drop-shadow(0 0 10px #ffd54f) drop-shadow(0 0 24px #ff8f00) brightness(1.08)"
      },
      "shadow": { filter: "drop-shadow(5px 5px 5px rgba(0, 0, 0, 0.75))" },
      "bold-shadow": { filter: "drop-shadow(12px 12px 0 rgba(0, 0, 0, 0.85))" },
      "drop-shadow": { filter: "drop-shadow(14px 18px 14px rgba(0, 0, 0, 0.8))" },
      "blur": { filter: "blur(4px)" },
      "wave": { filter: 'url("#song")' },
      "mask": {
        maskImage: "radial-gradient(ellipse at center, #000000 42%, transparent 72%)",
        webkitMaskImage: "radial-gradient(ellipse at center, #000000 42%, transparent 72%)"
      },
      "alpha": { opacity: "0.4" }
    };

    function datLaiAnh() {
      anhMinhHoa.style.filter = "none";
      anhMinhHoa.style.transform = "none";
      anhMinhHoa.style.opacity = "1";
      anhMinhHoa.style.maskImage = "none";
      anhMinhHoa.style.webkitMaskImage = "none";
    }

    function apDungHieuUng(tenHieuUng) {
      datLaiAnh();

      const cauHinh = HIEU_UNG[tenHieuUng];
      if (!cauHinh) {
        return;
      }

      if (cauHinh.filter !== undefined) {
        anhMinhHoa.style.filter = cauHinh.filter;
      }
      if (cauHinh.transform !== undefined) {
        anhMinhHoa.style.transform = cauHinh.transform;
      }
      if (cauHinh.opacity !== undefined) {
        anhMinhHoa.style.opacity = cauHinh.opacity;
      }
      if (cauHinh.maskImage !== undefined) {
        anhMinhHoa.style.maskImage = cauHinh.maskImage;
      }
      if (cauHinh.webkitMaskImage !== undefined) {
        anhMinhHoa.style.webkitMaskImage = cauHinh.webkitMaskImage;
      }
    }

    cacNutHieuUng.forEach(function (nut) {
      nut.addEventListener("click", function () {
        cacNutHieuUng.forEach(function (nutKhac) {
          nutKhac.classList.remove("active");
          nutKhac.setAttribute("aria-pressed", "false");
        });

        nut.classList.add("active");
        nut.setAttribute("aria-pressed", "true");
        apDungHieuUng(nut.dataset.hieuUng);
      });
    });

    apDungHieuUng("gray");
