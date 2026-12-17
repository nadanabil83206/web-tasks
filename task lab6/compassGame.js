let topDirection = document.getElementById("top");
let leftDirection = document.getElementById("left");
let rightDirection = document.getElementById("right");
let bottomDirection = document.getElementById("bottom");


let topLeftButton = document.getElementById("topLeft");
let middleButton = document.getElementById("middle");
let bottomRightButton = document.getElementById("bottomRight");

let restartButton = document.getElementById("restartBtn");
let updateButton = document.getElementById("updateBtn");

let topInput = document.getElementById("topInput");
let leftInput = document.getElementById("leftInput");
let rightInput = document.getElementById("rightInput");
let bottomInput = document.getElementById("bottomInput");

topDirection.textContent = "S";
leftDirection.textContent = "E";
rightDirection.textContent = "W";
bottomDirection.textContent = "N";


restartButton.onclick = function() {

    topDirection.textContent = "";
    leftDirection.textContent = "";
    rightDirection.textContent = "";
    bottomDirection.textContent = "";

    topInput.disabled = false;
    leftInput.disabled = false;
    rightInput.disabled = false;
    bottomInput.disabled = false;

    updateButton.disabled = false;

};


updateButton.onclick = function() {

    topDirection.textContent = topInput.value;
    leftDirection.textContent = leftInput.value;
    rightDirection.textContent = rightInput.value;
    bottomDirection.textContent = bottomInput.value;

    topInput.disabled = true;
    leftInput.disabled = true;
    rightInput.disabled = true;
    bottomInput.disabled = true;

    updateButton.disabled = true;

};


topLeftButton.onclick = function() {

    let temp = topDirection.textContent;

    topDirection.textContent = leftDirection.textContent;

    leftDirection.textContent = temp;

};


middleButton.onclick = function() {

    let temp = leftDirection.textContent;

    leftDirection.textContent = rightDirection.textContent;

    rightDirection.textContent = temp;
};


bottomRightButton.onclick = function() {

    let temp = bottomDirection.textContent;

    bottomDirection.textContent = rightDirection.textContent;

    rightDirection.textContent = temp;

};