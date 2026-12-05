const wonders = [
  [
    "1-vinh-ha-long.jpg",
    "Vịnh Hạ Long",
    "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
  ],
  [
    "2-son-doong.jpg",
    "Hang Sơn Đoòng",
    "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
  ],
  [
    "3-thac-ban-gioc.jpg",
    "Thác Bản Giốc",
    "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
  ],
  [
    "4-fansipan.jpg",
    "Fansipan",
    "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
  ],
  [
    "5-mekong.jpg",
    "Đồng bằng sông Cửu Long",
    "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
  ],
  [
    "6-phong-nha.jpg",
    "Động Phong Nha",
    "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
  ],
];
const grid = document.getElementById("wonders");
for (const [file, name, description] of wonders) {
  const article = document.createElement("article");
  article.className = "wonder-card";
  const image = document.createElement("img");
  image.src = "images/" + file;
  image.alt = name;
  const heading = document.createElement("h2");
  heading.textContent = grid.children.length + 1 + ". " + name;
  const paragraph = document.createElement("p");
  paragraph.textContent = description;
  article.append(image, heading, paragraph);
  grid.append(article);
}
