/**
 * SECTION: Script-wide variables
 */
let mobileNavigation = document.getElementById("nav__mobile--opened");
let mobileNavBtnOpen = document.getElementById("nav-open");
let mobileNavBtnClose = document.getElementById("nav-close");
let mobileNavLinks = document.querySelectorAll(".navLink");

let imageViewer = document.getElementById("image_viewer");
let imageViewBtnClose = document.getElementById("img-close");
let galleryImages = document.querySelectorAll(".galleryImg");
let subjectImage = document.getElementById("update-image");

/**
 * SECTION: Mobile-navigation Logic
 */
mobileNavBtnOpen.addEventListener('click', () => {
    mobileNavigation.classList.toggle("hidden");
});

mobileNavBtnClose.addEventListener('click', () => {
    mobileNavigation.classList.toggle("hidden");
});

mobileNavLinks.forEach((navLink) => {
    navLink.addEventListener('click', () => {
        mobileNavigation.classList.toggle("hidden");
    });
});

/**
 * SECTION: Image-gallery Logic
 */
galleryImages.forEach((galleryImage) => {
    galleryImage.addEventListener('click', (event) => {
        let imagePath = event.target.getAttribute('src');
        subjectImage.src = imagePath;
        imageViewer.classList.toggle("hidden");
    });
});

imageViewBtnClose.addEventListener('click', () => {
    imageViewer.classList.toggle("hidden");
});

