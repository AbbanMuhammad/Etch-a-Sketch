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

    square.dataset.hoverCount = 0;
    square.dataset.baseColor = "";

    square.addEventListener("mouseenter", () => {
      let hoverCount = parseInt(square.dataset.hoverCount, 10);

      if (hoverCount === 0) {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);

        square.dataset.baseColor = `${r},${g},${b}`;
        square.style.backgroundColor = `rgb(${r},${g},${b})`;
      } else if (hoverCount < 10) {
        const [r, g, b] = square.dataset.baseColor.split(",").map(Number);
        const darkenFactor = 1 - (hoverCount + 1) * 0.1;
        const newR = Math.floor(r * darkenFactor);
        const newG = Math.floor(g * darkenFactor);
        const newB = Math.floor(b * darkenFactor);
        square.style.backgroundColor`rgb(${newR},${newG},${newB})`;
      }

      if (hoverCount < 10) {
        square.dataset.hoverCount = hoverCount + 1;
      }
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
