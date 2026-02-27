document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("mainNav");
  const navToggle = document.getElementById("navToggle");
  const yearSpan = document.getElementById("year");

  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      nav.classList.toggle("is-open");
    });

    nav.querySelectorAll("a[href^=\"#\"]").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
      });
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
});

