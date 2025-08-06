let btn = document.getElementById("change-color-btn");
function getRandomColor() {
  const randomColor = Math.floor(Math.random() * 16777215).toString(16);
  document.getElementById("color").innerHTML = "#" + randomColor;
  document.getElementById("color").style.color = "black";
  document.getElementById("display").style.backgroundColor = "#" + randomColor;
}
btn.addEventListener("click", getRandomColor);
