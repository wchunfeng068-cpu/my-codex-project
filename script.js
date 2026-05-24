const animatedElements = document.querySelectorAll("[data-animate]");

const reveal = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        reveal.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.18 }
);

for (const element of animatedElements) {
  reveal.observe(element);
}

const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "留言已记录，后续可接入真实表单接口。";
  });
}
