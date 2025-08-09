const conDiv = document.querySelector(".container");

conDiv.style.display = "flex";
conDiv.style.flexWrap = "wrap";
conDiv.style.width = "480px";

const squaresPerRow = 16;
const totalSquares = squaresPerRow * squaresPerRow;

for (let i = 0; i < totalSquares; i++) {
  const square = document.createElement("div");
  square.classList.add("square");
  conDiv.appendChild(square);
}
