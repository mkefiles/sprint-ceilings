/**
 * SECTION: Script-wide variables
 */
let mobileNavigation = document.getElementById("nav__mobile--opened");
let mobileNavBtnOpen = document.getElementById("nav-open");
let mobileNavBtnClose = document.getElementById("nav-close");
let mobileNavLinks = document.querySelectorAll(".navLink");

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