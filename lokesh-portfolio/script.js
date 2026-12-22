document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();

  // Close the mobile navigation after selecting a section.
  document.querySelectorAll("#navLinks .nav-link").forEach(link => {
    link.addEventListener("click", () => {
      const menu = document.getElementById("navLinks");
      if (menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  // Subtle entrance animation for content cards.
  const items = document.querySelectorAll(".skill-card, .edu-card, .timeline-item, .info-panel");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(item => {
      item.classList.add("reveal");
      observer.observe(item);
    });
  }
});