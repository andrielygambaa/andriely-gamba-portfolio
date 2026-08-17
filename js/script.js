document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Menu mobile (abrir/fechar) ---------- */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Modo claro / escuro ---------- */
  const themeToggle = document.getElementById("themeToggle");

  function setThemeIcon() {
    if (!themeToggle) return;
    const current = document.documentElement.getAttribute("data-theme");
    themeToggle.textContent = current === "dark" ? "☀️" : "🌙";
  }

  if (themeToggle) {
    setThemeIcon(); // ícone certo assim que a página carrega

    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      // guarda a escolha em um cookie por 1 ano, pra valer em todas as páginas
      document.cookie = "theme=" + next + "; path=/; max-age=31536000";
      setThemeIcon();
    });
  }

  /* ---------- Animação de "revelar" ao rolar a página ---------- */
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && revealItems.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("in-view"));
  }

  /* ---------- Texto do "Ver mais" / "Ver menos" ---------- */
  document.querySelectorAll("details.more").forEach((det) => {
    const summary = det.querySelector("summary");
    if (!summary) return;
    const openText = "Ver menos ↑";
    const closedText = summary.textContent.trim() || "Ver mais ↓";
    det.addEventListener("toggle", () => {
      summary.textContent = det.open ? openText : closedText;
    });
  });

  /* ---------- Ano automático no rodapé ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ---------- Formulário de contato (demonstração, sem back-end ainda) ---------- */
  const contactForm = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");

  if (contactForm && formNote) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      formNote.textContent = "Mensagem \"enviada\"!  Este é um formulário de demonstração — a conexão com back-end chega nas próximas semanas da disciplina.";
      contactForm.reset();
    });
  }
});
