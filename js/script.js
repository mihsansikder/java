// alert ("JavaScript Connected")
// ----------------------------------
let titleOne = document.getElementById("titleOne")
let inputOne = document.getElementById("inputOne")
let btnOne = document.getElementById("btnOne")
let errorOne = document.getElementById("errorOne")

let titleTwo =document.getElementById("titleTwo")
let inputTwo =document.getElementById("inputTwo")
let btnTwo =document.getElementById("btnTwo")
let errorTwo =document.getElementById("errorTwo")
let textOne =document.getElementById("textOne")

let titleThree = document.getElementById("titleThree")
let inputThree = document.getElementById("inputThree")
let btnThree = document.getElementById("btnThree")
let errorThree = document.getElementById("errorThree")

let titleFour =document.getElementById("titleFour")
let inputFour =document.getElementById("inputFour")
let btnFour =document.getElementById("btnFour")
let errorFour =document.getElementById("errorFour")
let textTwo =document.getElementById("textTwo")
// -------------------------------------------------------------


btnOne.addEventListener("click", () => {
    if (inputOne.value === "") {
        errorOne.style.display = "block";
    } else {
        titleOne.style.display = "none";
        titleTwo.style.display="block";
        textOne.innerText = `player-1 ${inputOne.value}`;
    }
});

// ---------------------------------------------------------

btnTwo.addEventListener("click", () => {
    if (inputTwo.value === "") {
        errorTwo.style.display = "block";
    } else {
        titleTwo.style.display = "none";
        titleThree.style.display="block";
    }
});
// ----------------------------------------------------

btnThree.addEventListener("click", () => {
    if (inputThree.value === "") {
        errorThree.style.display = "block";
    } else {
        titleThree.style.display = "none";
        titleFour.style.display= "block";
        textTwo.innerText = `player-2 ${inputThree.value}`;
    }
});
// ---------------------------------------------------------

btnFour.addEventListener("click", () => {
    if (inputFour.value === inputTwo.value) {
        titleFour.style.display = "none";
        result.style.display = "block";
    } else {
        titleFour.style.display = "none"
        wrong.style.display = "block";
        
    }
});


