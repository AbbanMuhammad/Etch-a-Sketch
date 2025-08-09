const conDiv = document.querySelector(".container");

conDiv.style.display = "flex";
conDiv.style.flexWrap = "wrap";

//ADD THE 16 DIVS
for (let i = 1; i <= 256; i++) {
  const div = document.createElement("div");
  div.style.cssText = "border: 1px solid blue; height: 30px; width: 30px";
  conDiv.appendChild(div);
}
