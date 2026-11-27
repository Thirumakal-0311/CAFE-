
// MOBILE NAVIGATION

const navLinks = document.querySelector(".nav-links");

// Smooth scrolling for navigation links

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// CONTACT FORM

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = contactForm.querySelector('input[type="text"]').value;

    alert("Thank you, " + name + "! Your message has been received.");

    contactForm.reset();

});


// SCROLL ANIMATION

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.1
});

sections.forEach(section => {

    observer.observe(section);

});


// WELCOME MESSAGE

window.addEventListener("load", function() {

    console.log("Welcome to Brew & Bloom Cafe!");

});
