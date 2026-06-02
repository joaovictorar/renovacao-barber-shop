// ======================================================
// CONFIGURAÇÃO DO CALENDLY
// ======================================================
const CALENDLY_LINKS = {
  geral: "https://calendly.com/SEU-USUARIO/agendamento",
  corte: "https://calendly.com/SEU-USUARIO/corte-masculino",
  barba: "https://calendly.com/SEU-USUARIO/barba",
  combo: "https://calendly.com/SEU-USUARIO/corte-barba",
  degrade: "https://calendly.com/SEU-USUARIO/degrade",
  pigmentacao: "https://calendly.com/SEU-USUARIO/pigmentacao",
  sobrancelha: "https://calendly.com/SEU-USUARIO/sobrancelha",
};

// NAV scroll
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const closeMenu = document.getElementById("closeMenu");

function openMobile() {
  mobileMenu.classList.add("open");
}

function closeMobile() {
  mobileMenu.classList.remove("open");
}

menuBtn.addEventListener("click", openMobile);
closeMenu.addEventListener("click", closeMobile);

// Permite abrir/fechar o menu mobile com a tecla Enter
menuBtn.addEventListener("keypress", (e) => {
  if (e.key === "Enter") openMobile();
});

// Calendly popup
function openCalendly(serviceName = "geral") {
  const calendlyUrl = CALENDLY_LINKS[serviceName] || CALENDLY_LINKS.geral;

  if (calendlyUrl.includes("SEU-USUARIO")) {
    alert(
      "Calendly ainda não configurado. Depois que criar sua conta, abra assets/js/script.js e troque os links em CALENDLY_LINKS."
    );
    return;
  }

  if (window.Calendly) {
    window.Calendly.initPopupWidget({ url: calendlyUrl });
  } else {
    window.open(calendlyUrl, "_blank", "noopener,noreferrer");
  }
}

document.querySelectorAll(".js-calendly").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    closeMobile();
    const serviceName = button.dataset.service || "geral";
    openCalendly(serviceName);
  });
});

// Scroll reveal
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

reveals.forEach((element) => observer.observe(element));

// Active nav link highlight
const sections = document.querySelectorAll("section[id], footer[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    // Ajustado para compensar o scroll-padding-top
    if (window.scrollY >= section.offsetTop - 100) {
      current = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.style.color = link.getAttribute("href") === "#" + current ? "var(--gold)" : "";
  });
});