
let navBtn = document.getElementById("navBtn");
let navMenu = document.getElementById("navMenu");
let btnSymbole = document.querySelector("i");

navBtn.addEventListener("click",()=>{
    navMenu.classList.toggle("active");
    btnSymbole.classList.toggle("fa-bars");
    btnSymbole.classList.toggle("fa-xmark");
});
