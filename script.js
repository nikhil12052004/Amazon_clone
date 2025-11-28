let slides = document.querySelectorAll(".hero-slider img");
let index = 0;

function changeSlide() {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
}
setInterval(changeSlide, 5000); 


document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".trend-slide").forEach((section) => {
        let productSlide = section.querySelector(".product-slide");
        let leftBtn = section.querySelector(".l-btn");
        let rightBtn = section.querySelector(".r-btn");

        let scrollAmount = productSlide.clientWidth / 2; 

        rightBtn.addEventListener("click", function () {
            productSlide.scrollBy({ left: scrollAmount, behavior: "smooth" });
        });

        leftBtn.addEventListener("click", function () {
            productSlide.scrollBy({ left: -scrollAmount, behavior: "smooth" });
        });
    });
});




document.addEventListener("DOMContentLoaded", function () {
    const sidebar = document.querySelector(".sidebar");
    const openSidebar = document.querySelector(".panel-all"); 
    const closeSidebar = document.querySelector(".close-sidebar");
    const overlay = document.querySelector(".black");

    openSidebar.addEventListener("click", function () {
        sidebar.classList.add("open");
        overlay.classList.add("visible");
    });

    closeSidebar.addEventListener("click", function () {
        sidebar.classList.remove("open");
        overlay.classList.remove("visible");
    });

    overlay.addEventListener("click", function () {
        sidebar.classList.remove("open");
        overlay.classList.remove("visible");
    });
});



document.querySelector(".backtop").addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth" 
    });
});


document.addEventListener("DOMContentLoaded", function () {
    let signinBtn = document.querySelector(".nav-signin");
    let popup = document.querySelector(".hdn-sign");
    let triangle = document.querySelector(".triangle");

    signinBtn.addEventListener("click", function (event) {
        event.stopPropagation(); 
        popup.classList.toggle("active");
        triangle.classList.toggle("active");
    });

    document.addEventListener("click", function (event) {
        if (!popup.contains(event.target) && !signinBtn.contains(event.target)) {
            popup.classList.remove("active");
            triangle.classList.remove("active");
        }
    });
});

