// Mobile Menu
const toggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if(toggle){
    toggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });
}

// Smooth Scroll
document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});

// Demo Button
const demoBtn = document.getElementById("demo-btn");
if(demoBtn){
    demoBtn.addEventListener("click", () => {
        alert("Demo request submitted successfully!");
    });
}
