(() => {
  const doc = document.documentElement;
  doc.classList.add("js");

  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelectorAll(".global-nav a");

  const setHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };

  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navToggle) navToggle.checked = false;
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navToggle) {
      navToggle.checked = false;
    }
  });

  const revealTargets = document.querySelectorAll(
    ".section, .feature-card, .work-card, .service-block, .message-grid, .company-photo, .contact-lead, .contact-form"
  );

  if ("IntersectionObserver" in window) {
    revealTargets.forEach((target) => target.classList.add("reveal-target"));
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14 }
    );
    revealTargets.forEach((target) => revealObserver.observe(target));
  }

  const worksWrap = document.querySelector(".works-filter-wrap");
  if (worksWrap) {
    const filters = worksWrap.querySelectorAll('input[name="works-filter"]');
    const cards = worksWrap.querySelectorAll(".work-card");
    const tabs = worksWrap.querySelector(".filter-tabs");
    const count = document.createElement("p");
    count.className = "works-count";
    count.setAttribute("aria-live", "polite");
    tabs.insertAdjacentElement("afterend", count);

    const filterMap = {
      "filter-all": "all",
      "filter-wall": "wall",
      "filter-roof": "roof",
      "filter-reform": "reform",
      "filter-facility": "facility",
    };

    const updateWorks = () => {
      const checked = worksWrap.querySelector('input[name="works-filter"]:checked');
      const activeCategory = filterMap[checked?.id] || "all";
      let visibleCount = 0;

      filters.forEach((filter) => {
        const label = worksWrap.querySelector(`label[for="${filter.id}"]`);
        if (label) label.setAttribute("aria-selected", String(filter.checked));
      });

      cards.forEach((card) => {
        const shouldShow = activeCategory === "all" || card.dataset.category === activeCategory;
        card.classList.toggle("is-hidden", !shouldShow);
        card.setAttribute("aria-hidden", String(!shouldShow));
        if (shouldShow) visibleCount += 1;
      });

      count.textContent = `${visibleCount}件の施工事例を表示中`;
    };

    filters.forEach((filter) => filter.addEventListener("change", updateWorks));
    updateWorks();
  }

  const faqItems = document.querySelectorAll(".faq-list details");
  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      faqItems.forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });

  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    const status = document.createElement("p");
    status.className = "form-status";
    status.setAttribute("aria-live", "polite");
    contactForm.append(status);

    const requiredFields = contactForm.querySelectorAll("[required]");
    requiredFields.forEach((field) => {
      field.addEventListener("input", () => field.classList.remove("is-invalid"));
    });

    contactForm.addEventListener("submit", (event) => {
      if (!contactForm.checkValidity()) {
        event.preventDefault();
        requiredFields.forEach((field) => {
          field.classList.toggle("is-invalid", !field.checkValidity());
        });
        status.className = "form-status is-error";
        status.textContent = "必須項目を確認してください。";
        contactForm.reportValidity();
        return;
      }

      event.preventDefault();
      status.className = "form-status is-success";
      status.textContent = "送信デモが完了しました。実運用時はNetlify Formsで送信できます。";
      contactForm.reset();
      requiredFields.forEach((field) => field.classList.remove("is-invalid"));
    });
  }

  const contactAnchor = document.querySelector(".contact-form");
  document.querySelectorAll('a[href="contact.html"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      if (!contactAnchor || !location.pathname.endsWith("/contact.html")) return;
      event.preventDefault();
      contactAnchor.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
})();
