/* =========================
   PRODUCT SLIDER
========================= */

const slider = document.getElementById("productSlider");

const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");

rightBtn.addEventListener("click", () => {

    slider.scrollBy({
        left: 350,
        behavior: "smooth"
    });

});

leftBtn.addEventListener("click", () => {

    slider.scrollBy({
        left: -350,
        behavior: "smooth"
    });

});

/* =========================
   MOBILE MENU
========================= */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});
/* =========================
   TESTIMONIAL SLIDER
========================= */

const testimonials =
document.querySelectorAll(".testimonial-card");

let testimonialIndex = 0;

function showTestimonials(){

    testimonials.forEach((testimonial) => {

        testimonial.classList.remove(
            "active-testimonial"
        );

    });

    testimonialIndex++;

    if(testimonialIndex > testimonials.length - 1){

        testimonialIndex = 0;

    }

    testimonials[testimonialIndex]
    .classList.add("active-testimonial");

}

setInterval(showTestimonials, 4000);

/* =========================
   STICKY NAVBAR
========================= */

const header =
document.querySelector("header");

window.addEventListener("scroll", () => {

    header.classList.toggle(
        "sticky",
        window.scrollY > 50
    );

});
/* =========================
   SCROLL REVEAL
========================= */

function revealSections(){

    const reveals =
    document.querySelectorAll(".reveal");

    reveals.forEach((section) => {

        const windowHeight =
        window.innerHeight;

        const revealTop =
        section.getBoundingClientRect().top;

        const revealPoint = 100;

        if(revealTop < windowHeight - revealPoint){

            section.classList.add("active");

        }

    });

}

window.addEventListener(
    "scroll",
    revealSections
);

/* LOAD FIRST SECTIONS */

revealSections();
/* =========================
   HERO TEXT CHANGER
========================= */

const changingText =
document.getElementById(
    "changingText"
);

const textArray = [

    "Modern PVC Ceilings",

    "Luxury Wardrobes",

    "Stylish Cornices",

    "Custom Furniture",

    "Modern Interior Designs"

];

let textIndex = 0;

function changeHeroText(){

    textIndex++;

    if(textIndex >= textArray.length){

        textIndex = 0;

    }

    changingText.textContent =
    textArray[textIndex];

}

setInterval(changeHeroText, 3000);

/* =========================
   LOADING SCREEN
========================= */

window.addEventListener("load", () => {

    const loader =
    document.querySelector(
        ".loader-wrapper"
    );

    setTimeout(() => {

        loader.classList.add(
            "fade-out"
        );

    }, 1500);

});
/* =========================
   DARK/LIGHT MODE
========================= */

const themeToggle =
document.getElementById(
    "themeToggle"
);

themeToggle.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "light-mode"
        );

        /* CHANGE ICON */

        const icon =
        themeToggle.querySelector("i");

        if(document.body.classList.contains(
            "light-mode"
        )){

            icon.classList.remove(
                "fa-moon"
            );

            icon.classList.add(
                "fa-sun"
            );

        }

        else{

            icon.classList.remove(
                "fa-sun"
            );

            icon.classList.add(
                "fa-moon"
            );

        }

    }
);
/* =========================
   PRODUCT SEARCH
========================= */

const searchInput = document.getElementById("searchInput");
if(searchInput){
  searchInput.addEventListener("input", () => {
    const val = searchInput.value.toLowerCase().trim();
    document.querySelectorAll(".product-card").forEach(card => {
      const name = card.querySelector("h3").textContent.toLowerCase();
      if(name.includes(val)){
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });
  });
}
// COUNTERS
const counters = document.querySelectorAll(".counter");
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    const counter = entry.target;
    const target = +counter.dataset.target;
    let count = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const timer = setInterval(() => {
      count += step;
      if(count >= target){ count = target; clearInterval(timer); }
      counter.textContent = count;
    }, 30);
    counterObserver.unobserve(counter);
  });
});
counters.forEach(c => counterObserver.observe(c));
searchInput.addEventListener(
    "keyup",
    () => {

        const searchValue =
        searchInput.value.toLowerCase();

        const productCards =
        document.querySelectorAll(
            ".gallery-card"
        );

        productCards.forEach((card) => {

            const productName =
            card.querySelector("h3")
            .textContent
            .toLowerCase();

            if(productName.includes(
                searchValue
            )){

                card.style.display =
                "block";

            }

            else{

                card.style.display =
                "none";

            }

        });

    }
);
// Force hero video autoplay
const heroVideo = document.getElementById('heroVideo');
if (heroVideo) {
  heroVideo.muted = true;
  heroVideo.playsInline = true;
  const playPromise = heroVideo.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      // If phone still blocks, play on first touch
      document.addEventListener('touchstart', () => heroVideo.play(), { once: true });
      document.addEventListener('click', () => heroVideo.play(), { once: true });
    });
  }
}