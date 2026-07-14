// Dark / Light Mode

const themeBtn = document.getElementById("themeBtn");

themeBtn.onclick = function () {

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

themeBtn.innerHTML='<i class="fas fa-sun"></i>';

}else{

themeBtn.innerHTML='<i class="fas fa-moon"></i>';

}

};

// Booking Form

document.getElementById("bookingForm")
.addEventListener("submit",function(e){

e.preventDefault();

alert("🎉 Your Trip Has Been Booked Successfully!");

this.reset();

});

// Back To Top Button

let topBtn=document.getElementById("topBtn");

window.onscroll=function(){

if(document.documentElement.scrollTop>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

};

function topFunction(){

window.scrollTo({

top:0,

behavior:"smooth"

});

}

// Smooth Scrolling

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

});

});