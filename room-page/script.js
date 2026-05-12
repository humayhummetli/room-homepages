const slides = [
    {
        image: "./images/desktop-image-hero-1.jpg",
        title1: "Discover innovative",
        title2: "ways to decorate",
        text: "We provide unmatched quality, comfort, and style for property owners across the country. Our experts combine form and function in bringing your vision to life. Create a room in your own style with our collection and make your property a reflection of you and what you love."
    },
    {
        image: "./images/desktop-image-hero-2.jpg",
        title1: "We are available all",
        title2: "across the globe",
        text: "With stores all over the world, it's easy for you to find furniture for your home or place of business. Locally, we're in most major cities throughout the country. Find the branch nearest you using our store locator. Any questions? Don't hesitate to contact us today."
    },
    {
        image: "./images/desktop-image-hero-3.jpg",
        title1: "Manufactured with",
        title2: "the best materials",
        text: "Our modern furniture store provide a high level of quality. Our company has invested in advanced technology to ensure that every product is made as perfect and as consistent as possible. With three decades of experience in this industry, we understand what customers want for their home and office."
    }
];

let current = 0;

function changeSlide(direction) {
    current += direction;
    if (current < 0) current = slides.length - 1;
    if (current >= slides.length) current = 0;

    const slide = slides[current];

    document.querySelector(".first-layer-image img").src = slide.image;
    document.querySelector(".h1-text span:first-child").textContent = slide.title1;
    document.querySelector(".h1-text span:last-child").textContent = slide.title2;
    document.querySelector(".p-text").textContent = slide.text;

}
const burgerBtn = document.querySelector('.burger-btn');
const mobileNav = document.querySelector('.mobile-nav');
const navOverlay = document.querySelector('.nav-overlay');
const closeBtn = document.querySelector('.burger-btn-close');

burgerBtn.addEventListener('click', () => {
    mobileNav.classList.add('active');
    navOverlay.classList.add('active');
});

closeBtn.addEventListener('click', () => {
    mobileNav.classList.remove('active');
    navOverlay.classList.remove('active');
});

navOverlay.addEventListener('click', () => {
    mobileNav.classList.remove('active');
    navOverlay.classList.remove('active');
});
