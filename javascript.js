const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

if(menuBtn){
    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("active");
    });
}




document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});




const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if(scrollY >= sectionTop){
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        }

    });

});




const revealElements = document.querySelectorAll(
".card, .shot, .hero-text, .hero-img"
);

function revealOnScroll(){

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;

        if(revealTop < windowHeight - 100){
            element.classList.add("show");
        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


// Download Button Demo

const downloadBtns = document.querySelectorAll(".primary");

downloadBtns.forEach(btn => {

    btn.addEventListener("click", (e) => {

        if(btn.getAttribute("href") === "#"){

            e.preventDefault();

            alert(
                "Download link ntabwo irashyirwaho. Shyiramo APK cyangwa App Store URL."
            );

        }

    });

});



const form = document.querySelector("#contactForm");

if(form){

    form.addEventListener("submit", function(e){

        e.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const message = document.querySelector("#message").value.trim();

        if(name === "" || email === "" || message === ""){

            alert("Uzuza ibisabwa byose.");

            return;

        }

        alert("Message yoherejwe neza!");

        form.reset();

    });

}