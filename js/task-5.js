const htmlColor = document.querySelector(".color");
const changeColor = document.querySelector(".change-color");
const htmlBody = document.querySelector("body");

function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

changeColor.addEventListener("click", (e) => {
  const newColor = getRandomHexColor();
  htmlColor.textContent = newColor;
  htmlBody.style.background = newColor;
});
