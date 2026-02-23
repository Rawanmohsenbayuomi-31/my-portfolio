// // 1. Theme Logic
// const themeToggle = document.getElementById("themeToggle");
// const html = document.documentElement;
// const currentTheme = localStorage.getItem("theme") || "light";

// if (currentTheme === "dark") html.classList.add("dark");

// themeToggle.addEventListener("click", () => {
//   html.classList.toggle("dark");
//   localStorage.setItem(
//     "theme",
//     html.classList.contains("dark") ? "dark" : "light",
//   );
// });

window.addEventListener("load", () => { loader.style.display = "none" });

// Hamburger Menu
function toggleMenu(){
document.getElementById("navLinks").classList.toggle("active");
}

// Scroll Progress
window.onscroll=function(){
let winScroll=document.documentElement.scrollTop;
let height=document.documentElement.scrollHeight-document.documentElement.clientHeight;
document.getElementById("progress-bar").style.width=(winScroll/height)*100+"%";
};


/* Skills Animation */
    window.addEventListener("scroll", () => {
      document.querySelector(".html").style.width = "95%";
      document.querySelector(".css").style.width = "90%";
      document.querySelector(".js").style.width = "75%";
      document.querySelector(".bootstrap").style.width = "90%";
      document.querySelector(".tailwind").style.width = "80%";
    });

    //Testimonials
    let index = 0;
    const testimonials = document.querySelectorAll(".testimonial");
    setInterval(() => {
      testimonials[index].classList.remove("active");
      index = (index + 1) % testimonials.length;
      testimonials[index].classList.add("active");
    }, 3000);

// Reveal Animation
function reveal() {
   document.querySelectorAll(".reveal").forEach(el => {
     if (el.getBoundingClientRect().top < window.innerHeight - 150) {
      el.classList.add("active");
    }
  });
}
 window.addEventListener("scroll", reveal);


// Particles 
 tsParticles.load("tsparticles", { particles: { number: { value: 60 }, size: { value: 2 }, move: { speed: 1 }, links: { enable: true, color: "#6366f1" }, color: { value: "#6366f1" } } });

// EmailJS
  emailjs.init("2z6c7c7BuXND7tCYC");

  document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();

    const btn = this.querySelector("button");
    const text = this.querySelector(".submit-text");

    btn.disabled = true;
    text.textContent = "Sending...";

    emailjs.send("service_u1nkpvp", "template_t34a26c", {
      name: document.getElementById("contact-name").value,
      email: document.getElementById("contact-email").value,
      message: document.getElementById("contact-message").value,
    })
    .then(() => {
      text.textContent = "Message Sent ✅";
      this.reset();
      setTimeout(() => {
        text.textContent = "Send Message";
        btn.disabled = false;
      }, 2000);
    })
    .catch(() => {
      text.textContent = "Failed ❌";
      btn.disabled = false;
    });
  });
