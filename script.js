// Typing effect
const text = "HARIHARASUDAN SARAVANAN";
let index = 0;
function typeWriter() {
    if (index < text.length) {
        document.getElementById("typing-text").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 100);
    }
}
typeWriter();

// Time-based greeting
const hour = new Date().getHours();
let greetingText = "";
if (hour < 12) {
    greetingText = "Good Morning!";
} else if (hour < 18) {
    greetingText = "Good Afternoon!";
} else {
    greetingText = "Good Evening!";
}
document.getElementById("greeting").innerText = greetingText;

// Theme toggle
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    themeToggle.textContent = document.body.classList.contains("dark") ? "Switch to Light Theme" : "Switch to Dark Theme";
});

// Fade-in animation on scroll
const fadeElements = document.querySelectorAll(".fade-in");
function checkFadeIn() {
    const triggerBottom = window.innerHeight * 0.8;
    fadeElements.forEach(el => {
        const boxTop = el.getBoundingClientRect().top;
        if (boxTop < triggerBottom) {
            el.classList.add("show");
        }
    });
}
window.addEventListener("scroll", checkFadeIn);
checkFadeIn();

// Contact form submit (demo only)
document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("form-status").innerText = "✅ Thank you! Your message has been sent.";
    this.reset();
});
