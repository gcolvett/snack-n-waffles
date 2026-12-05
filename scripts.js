// MOBILE MENU
const mobileIcon = document.getElementById("mobile-icon");
const mobileIconClose = document.getElementById("mobile-icon-close");
const mobileMenu = document.getElementById("mobile-menu");
const overlay = document.getElementById("overlay");
const overlayBlur = document.getElementById("overlay-blur");

// open mobile menu
mobileIcon.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();

    mobileMenu.classList.remove("hidden");
    overlay.classList.remove("hidden");
    overlay.classList.add("fixed");
    overlayBlur.classList.add("fixed");
});

// close mobile menu
mobileIconClose.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();

    mobileMenu.classList.add("hidden");
    overlay.classList.add("hidden");
    overlay.classList.remove("fixed");
    overlayBlur.classList.remove("fixed");
});

// clicking outside closes mobile menu
document.addEventListener("click", (e) => {
    if (!mobileMenu.contains(e.target) &&
        !mobileIcon.contains(e.target)
    ) {
        mobileMenu.classList.add("hidden");
        overlay.classList.add("hidden");
        overlayBlur.classList.add("hidden");
    }
});

// PRODUCT GALLERY (DESKTOP)

const galleryFocus = document.getElementById("gallery-focus");
const gallery1 = document.getElementById("gallery-1");
const gallery2 = document.getElementById("gallery-2");
const gallery3 = document.getElementById("gallery-3");
const gallery4 = document.getElementById("gallery-4");
const gallery5 = document.getElementById("gallery-5");
const galleryImages = [gallery1, gallery2, gallery3, gallery4, gallery5];

galleryImages.forEach(function(image) {
    image.addEventListener("click", function() {

        galleryFocus.src = image.src;

        galleryImages.forEach(function(thumbnail) {
            thumbnail.classList.remove("active");
        });

        image.classList.add("active");
    });
});

// ACCORDIONS

const detailsFirst = document.getElementById("details-first");
const detailsSecond = document.getElementById("details-second");
const detailsSVGFirst = document.getElementById("details-svg-first");
const detailsSVGSecond = document.getElementById("details-svg-second");

detailsFirst.addEventListener("click", (e) => {
    // e.preventDefault();
    e.stopPropagation();

    if (detailsSVGFirst.classList.contains("open")) {
        detailsSVGFirst.classList.remove("open");
    } else {
        detailsSVGFirst.classList.add("open");
    }
});

detailsSecond.addEventListener("click", (e) => {
    // e.preventDefault();
    e.stopPropagation();

    if (detailsSVGSecond.classList.contains("open")) {
        detailsSVGSecond.classList.remove("open");
    } else {
        detailsSVGSecond.classList.add("open");
    }
});

// MORE FLAVORS HOVER

const mapleImage = document.getElementById("maple-img");
const cinnamonImage = document.getElementById("cinnamon-img");
const mapleCard = mapleImage.parentElement;
const cinnamonCard = cinnamonImage.parentElement;
const mapleOriginal = mapleImage.src;
const cinnamonOriginal = cinnamonImage.src;

mapleCard.addEventListener("mouseenter", function() {
    mapleImage.src = "images/ButteryMaple-overwrap2_28e27399-430d-41e4-96c0-09c95b7ca46f.png";
});

mapleCard.addEventListener("mouseleave", function() {
    mapleImage.src = mapleOriginal;
});

cinnamonCard.addEventListener("mouseenter", function() {
    cinnamonImage.src = "images/SweetCinnamonOverwrap_f050d866-4289-414f-a0ab-bbba53f0ce8e.png";
});

cinnamonCard.addEventListener("mouseleave", function() {
    cinnamonImage.src = cinnamonOriginal;
});