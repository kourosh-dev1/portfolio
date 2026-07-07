
// nva-menu
// nav-close
// nav-toggle

const navMenu = document.getElementById('nva-menu'),
navToggle = document.getElementById('nav-toggle'),
navClose = document.getElementById('nav-close');

if(navToggle){
    navToggle.addEventListener("click",()=>{
        navMenu.classList.add ('show-menu');
    })
}
if(navClose){
    navClose.addEventListener("click", ()=>{
        navMenu.classList.remove("show-menu");
    })
}



const navLink = document.querySelectorAll(".nav__link");

const linkAction = ()=>{
    const navMenu = document.getElementById('nva-menu')

    navMenu.classList.remove("show-menu");
}
navLink.forEach((e) => e.addEventListener("click", linkAction));



var typed = new Typed('#home-typed', {
      strings: [ "Front-End Developer", "Building Modern Websites","Creating Digital Experiences","Turning Ideas Into Reality"],
      typeSpeed: 60,
      backSpeed:40,
      backDelay:1500,
      startDelay:500,
      loop: true,
    });




    const showHeader = () => {
        const header = document.getElementById('header');
        this.scrollY >= 50
        ? header.classList.add('shadow-header')
        : header.classList.remove("shadow-header");
    };
    window.addEventListener("scroll", showHeader);

    const sr = ScrollReveal({
  origin: "bottom",
  distance: "50px",
  duration: 1000,
  delay: 200,
  reset: false,
});


sr.reveal(".about__item", {
  interval: 150,
});

sr.reveal(".projects__card", {
  interval: 200,
});

sr.reveal(".about__data, .about__image", {
  interval: 200,
});

sr.reveal(".resume__card", {
    interval: 180,
    origin: "bottom",
    distance: "60px",
    duration: 900,
    scale: 0.9,
});

sr.reveal(".section__title", {
    origin: "top",
    distance: "30px",
});

sr.reveal(".section__subtitle", {
    origin: "top",
    distance: "20px",
    delay: 200,
});

// contact

sr.reveal(".contact__card", {
  interval: 150,
});

sr.reveal(".contact__group", {
  delay: 300,
});

sr.reveal(".contact__box", {
  interval: 120,
});

sr.reveal(".contact__button", {
  delay: 500,
});

sr.reveal(".contact__note", {
  delay: 600,
});

/* Footer */
sr.reveal(".footer__logo", {
  delay: 200,
});

sr.reveal(".footer__description", {
  delay: 300,
});

sr.reveal(".footer__links", {
  delay: 400,
});

sr.reveal(".footer__bottom", {
  delay: 500,
});





// ===========================
// EmailJS Contact Form
// ===========================

// Public Key
emailjs.init("-de800KmrP9O53ps_");

// Form
const form = document.getElementById("contact-form");

if (form) {
    form.addEventListener("submit", function (e) {

        e.preventDefault();

        console.log("Form submitted...");

        emailjs.sendForm(
            "service_du9lp0b",      // Service ID
            "template_wnk2fqs",     // Template ID
            this
        )
        .then(function (response) {

            console.log("SUCCESS:", response);

            Toastify({
                text: "✅ Message sent successfully!",
                duration: 4000,
                gravity: "top",
                position: "right",
                close: true,
                stopOnFocus: true,
                style: {
                    background: "#00ADB5",
                    borderRadius: "12px",
                    color: "#fff",
                    fontWeight: "600",
                },
            }).showToast();

            form.reset();

        })
        .catch(function (error) {

            console.log("ERROR:", error);
            console.log("STATUS:", error.status);
            console.log("TEXT:", error.text);

            Toastify({
                text: "❌ Failed to send message!",
                duration: 3000,
                gravity: "top",
                position: "right",
                close: true,
                stopOnFocus: true,
                style: {
                    background: "#ff4d4d",
                    borderRadius: "12px",
                    color: "#fff",
                    fontWeight: "600",
                },
            }).showToast();

        });

    });
}

/*========== THEME TOGGLE ==========*/
const themeButton = document.getElementById("theme-button");
const body = document.body;

const lightTheme = "light-theme";
const iconTheme = "ri-sun-line";

// اگر قبلاً تم ذخیره شده بود
const selectedTheme = localStorage.getItem("selected-theme");

if (selectedTheme === "light") {
  body.classList.add(lightTheme);
  themeButton.querySelector("i").classList.replace("ri-moon-line", "ri-sun-line");
}

themeButton.addEventListener("click", () => {
  body.classList.toggle(lightTheme);

  const icon = themeButton.querySelector("i");

  if (body.classList.contains(lightTheme)) {
    icon.classList.replace("ri-moon-line", "ri-sun-line");
    localStorage.setItem("selected-theme", "light");
  } else {
    icon.classList.replace("ri-sun-line", "ri-moon-line");
    localStorage.setItem("selected-theme", "dark");
  }
});

// back to up
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if(window.scrollY > 400){
        backToTop.style.display = "flex";
    }else{
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
});

// loader
window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("loader-hide");
    }, 1200);

});