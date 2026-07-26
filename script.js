// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if(target){
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Contact form success message
const form = document.querySelector(".contact-form");

form.addEventListener("submit", function(e){
    e.preventDefault();
    alert("Thank you! Your message has been sent successfully.");
    form.reset();
});