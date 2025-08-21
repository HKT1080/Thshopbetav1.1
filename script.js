function randomAcc() {
  const items = [
    "Skin 2S - Giá trị 60k",
    "Skin 2S - Giá trị 150k",
    "Skin 3S - Giá trị 600k",
    "Skin 3S - Giá trị 1.2tr",
    "Acc Random có skin xịn",
    "Acc Random thường"
  ];
  const pick = items[Math.floor(Math.random() * items.length)];
  document.getElementById("result").innerText = "👉 Bạn nhận được: " + pick;
}