const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");


menuOpenButton.addEventListener("click", () => {
    document.body.classList.add("show-mobile-menu");
});

menuCloseButton.addEventListener("click", () => {
    document.body.classList.remove("show-mobile-menu");
});
const swiper = new Swiper('.slider-container', {
  loop: true,
  grabCursor: true,
  spaceBetween: 25,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
 breakpoints:{
   0: {
      slidesPerView: 1
   },
   768: {
      slidesPerView: 2
   },
   1024: {
      slidesPerView: 3
   }
 }
});
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                revealObserver.unobserve(entry.target);
            }

        });
    },
    {
        threshold: 0.15
    }
);
revealElements.forEach((element) => {
    revealObserver.observe(element);
});
const galleryImages = document.querySelectorAll(
    ".gallery-section .gallery-item img"
);
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox img");
const lightboxClose = document.querySelector(".lightbox-close");
galleryImages.forEach((image) => {
    image.addEventListener("click", () => {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightbox.classList.add("show");
        document.body.style.overflow = "hidden";
    });

});
lightboxClose.addEventListener("click", () => {
    lightbox.classList.remove("show");
    document.body.style.overflow = "";
});
lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        lightbox.classList.remove("show");
        document.body.style.overflow = "";
    }
});
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        lightbox.classList.remove("show");
        document.body.style.overflow = "";
    }
});
const scrollTopButton = document.querySelector(".scroll-top");
window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        scrollTopButton.classList.add("show");
    } else {
        scrollTopButton.classList.remove("show");
    }
});
scrollTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar ul li a");
window.addEventListener("scroll", () => {
    let currentSection = "";
    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;
        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }
    });
    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
});