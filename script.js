
// NAVBAR MOBILE

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});


// CLOSE MENU AFTER CLICK

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function(item) {
    item.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});


// CERTIFICATE SLIDER

const slider = document.getElementById("certificateSlider");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

nextBtn.addEventListener("click", function() {
    slider.scrollBy({
        left: 300,
        behavior: "smooth"
    });
});

prevBtn.addEventListener("click", function() {
    slider.scrollBy({
        left: -300,
        behavior: "smooth"
    });
});
