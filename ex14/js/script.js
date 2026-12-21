
const wonders = [
  {
    name: "Vịnh Hạ Long",
    image: "images/1-vinh-ha-long.jpg",
    description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
  },
  {
    name: "Hang Sơn Đoòng",
    image: "images/2-son-doong.jpg",
    description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình."
  },
  {
    name: "Thác Bản Giốc",
    image: "images/3-thac-ban-gioc.jpg",
    description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng."
  },
  {
    name: "Fansipan",
    image: "images/4-fansipan.jpg",
    description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai."
  },
  {
    name: "Đồng bằng sông Cửu Long",
    image: "images/5-mekong.jpg",
    description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam."
  },
  {
    name: "Động Phong Nha",
    image: "images/6-phong-nha.jpg",
    description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới."
  }
];

const wondersGrid = document.getElementById("wonders-grid");

wonders.forEach(function (item, index) {
  const card = document.createElement("article");
  card.className = "card";

  const image = document.createElement("img");
  image.src = item.image;
  image.alt = item.name;

  const title = document.createElement("h2");
  title.textContent = (index + 1) + ". " + item.name;

  const description = document.createElement("p");
  description.textContent = item.description;

  card.appendChild(image);
  card.appendChild(title);
  card.appendChild(description);
  wondersGrid.appendChild(card);
});
