document.addEventListener("DOMContentLoaded", () => {
  // 1. Кнопка «Наверх»
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  if (scrollTopBtn) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        scrollTopBtn.classList.add("show");
      } else {
        scrollTopBtn.classList.remove("show");
      }
    });

    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 2. Валидация форм Bootstrap (комментарий и обратная связь)
  const forms = document.querySelectorAll(".needs-validation");
  forms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        event.stopPropagation();
        form.classList.add("was-validated");
        return;
      }

      const alertId = form.dataset.successAlert;
      const alertBox = alertId ? document.getElementById(alertId) : null;
      if (alertBox) {
        alertBox.classList.remove("d-none");
      }

      form.reset();
      form.classList.remove("was-validated");
    });
  });

  // 3. Закрытие мобильного меню при переходе по якорной ссылке
  const navCollapse = document.getElementById("mainNavbar");
  const navLinks = document.querySelectorAll("#mainNavbar .nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapse && navCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse);
        bsCollapse.hide();
      }
    });
  });
});
