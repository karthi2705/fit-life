// MENU TOGGLE
const menu = document.querySelector(".menu");
const nav = document.querySelector(".nav-links");

menu.addEventListener("click",()=>{
nav.classList.toggle("show");
});


// BMI CALCULATOR
function calcBMI(){
let w=document.getElementById("weight").value;
let h=document.getElementById("height").value/100;

let bmi=(w/(h*h)).toFixed(1);

document.getElementById("bmiResult")
.innerText="BMI: "+bmi;
}


// WATER TRACKER (LOCAL STORAGE)
let water = localStorage.getItem("water") || 0;
document.getElementById("waterText").innerText = water + " ml";

function addWater(){
water = Number(water) + 250;
localStorage.setItem("water",water);
document.getElementById("waterText").innerText = water + " ml";
}


// CALORIES
function saveCalories(){
let c=document.getElementById("calories").value;
document.getElementById("calorieResult")
.innerText=c+" kcal saved";
}