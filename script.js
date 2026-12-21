
// Mobile navigation menu
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("nav");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        navigation.classList.toggle("open");

        const isOpen = navigation.classList.contains("open");
        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.textContent = isOpen ? "✕" : "☰";
    });
}

// Highlight the current page in the navigation
const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll("nav a").forEach(link => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    }
});

// Contact form behaviour
const contactForm = document.querySelector("#contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const phone = document.querySelector("#phone").value.trim();
        const service = document.querySelector("#service").value;
        const message = document.querySelector("#message").value.trim();

        if (!name || !phone || !service || !message) {
            alert("Please complete all the fields.");
            return;
        }

        const subject = encodeURIComponent("BashaProperties Enquiry");
        const body = encodeURIComponent(
            `Name: ${name}\nPhone: ${phone}\nService: ${service}\nMessage: ${message}`
        );

        const recipients = [
            "bashawaddaproperties@gmail.com",
            "dfire00400@gmail.com"
        ];

        window.location.href =
            `mailto:${recipients.join(",")}?subject=${subject}&body=${body}`;

        alert("Your email application should open with your enquiry.");
    });
}

// Reveal page sections as they enter the viewport.
const revealElements = document.querySelectorAll(
    ".section-title, .section-description, .cards, .info-panel, form"
);
const reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (revealElements.length && "IntersectionObserver" in window && !reduceMotion) {
    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}
