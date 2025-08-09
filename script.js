const conDiv = document.querySelector(".container");
const btn = document.querySelector("#btn");
const totalSize = 960;

// conDiv.style.flexWrap = "wrap";
// conDiv.style.width = "960px";

function theGrid(squaresPerSide) {
  conDiv.innerHTML = "";
  const squareSize = totalSize / squaresPerSide;

  for (let i = 0; i < squaresPerSide * squaresPerSide; i++) {
    const square = document.createElement("div");
    square.classList.add("square");
    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;

    square.addEventListener("mouseenter", () => {
      square.style.backgroundColor = "red";
    });

    conDiv.appendChild(square);
  }
}

btn.addEventListener("click", () => {
  let squaresPerSide = prompt("Enter number of squares per side (max 100):");

  squaresPerSide = Number(squaresPerSide);

  if (
    Number.isNaN(squaresPerSide) ||
    squaresPerSide < 1 ||
    squaresPerSide > 100
  ) {
    alert("Invalid input! Please enter a number between 1 and 100.");
    return;
  }

  theGrid(squaresPerSide);
});

theGrid(16);
