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

let contactForm = document.getElementById("contact-form");
let contactFormStatus = document.getElementById("form-output");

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

/**
 * SECTION: Contact-form Logic
 */
contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    let formData = new FormData(contactForm);
    let payload = Object.fromEntries(formData.entries());

    contactFormStatus.textContent = "Sending...";

    try {
        const response = await fetch(contactForm.action, {
            method: contactForm.method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload),
        });

        if (response.ok) {
            contactFormStatus.textContent = 'Thank you. Your message has been sent.';
            contactForm.reset();
        } else {
            contactFormStatus.textContent = "Failed to send message. Please try again.";
        }
    } catch (error) {
        contactFormStatus.textContent = "Network error. Please try again.";
    }
});