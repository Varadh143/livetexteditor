let output = document.getElementById("output");
let inputBox = document.getElementById("text-input");

inputBox.addEventListener("input", function () {
    output.innerText = inputBox.value;
});

function makeBold() {
    output.style.fontWeight = "bold";
}

function makeRed() {
    output.style.color = "red"
}

let currentSize = 16;

function increaseFont() {
    currentSize += 2;
    output.style.fontSize = currentSize + "px";
}

function decreaseFont() {
    currentSize -=2 ;
    output.style.fontSize = currentSize + "px";
}
