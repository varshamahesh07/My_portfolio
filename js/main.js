(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const projectDetails = {
    civicfix: {
      tag: "Full Stack Civic Tech",
      title: "CivicFix",
      subtitle: "AI-Powered Civic Complaint Management System",
      desc: "A web application that allows citizens to report public issues and helps authorities manage, track, and resolve complaints efficiently.",
      features: [
        "Separate citizen and authority access workflows for reporting and resolution",
        "Real-time complaint status tracking from submission to closure",
        "Priority and risk management to help authorities triage urgent civic issues",
        "Built with a clean web interface backed by Python and Flask"
      ],
      stack: ["HTML", "CSS", "JavaScript", "Python", "Flask"],
      note: "Additional AI features are planned for automated categorization and smart prioritization."
    },
    fintrack: {
      tag: "Java Backend & Security",
      title: "FinTrack",
      subtitle: "Personal Finance Management Application",
      desc: "A personal finance management application that helps users track income, manage daily expenses, plan monthly budgets, monitor savings, and receive bill reminders.",
      features: [
        "Income and daily expense tracking with structured budget planning",
        "Monthly budget monitoring and savings progress tracking",
        "Bill reminder support to stay ahead of recurring payments",
        "Secured backend architecture using Java 17, Spring Boot, and JWT authentication"
      ],
      stack: ["Java 17", "Spring Boot", "JWT Authentication"],
      note: "Additional database and frontend integration details can be added once linked to the FinTrack project repository."
    }
  };

  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  function setMobileMenu(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    mobileNav.hidden = !open;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isOpen);
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileMenu(false));
    });
  }

  // 2. Scroll-Spy Active Navigation Link
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-desktop .nav-link");

  if (sections.length && navLinks.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const isMatch = link.getAttribute("href") === `#${activeId}`;
            link.classList.toggle("active", isMatch);
          });
        });
      },
      { rootMargin: "-40% 0px -52% 0px" }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }

  // 3. Cursor Spotlight & Subtle 3D Avatar Tilt
  const spotlight = document.getElementById("cursorSpotlight");
  const avatarStage = document.getElementById("avatarStage");

  if (!prefersReducedMotion) {
    window.addEventListener(
      "pointermove",
      (event) => {
        if (spotlight) {
          spotlight.style.setProperty("--mx", `${event.clientX}px`);
          spotlight.style.setProperty("--my", `${event.clientY}px`);
        }
      },
      { passive: true }
    );

    if (avatarStage) {
      avatarStage.addEventListener("pointermove", (event) => {
        const rect = avatarStage.getBoundingClientRect();
        const relX = (event.clientX - rect.left) / rect.width - 0.5;
        const relY = (event.clientY - rect.top) / rect.height - 0.5;
        const rotateY = relX * 10;
        const rotateX = -relY * 10;
        avatarStage.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      });

      avatarStage.addEventListener("pointerleave", () => {
        avatarStage.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
      });
    }
  }

  // 4. Role Typewriter Effect
  const roleEl = document.getElementById("roleTyped");
  if (roleEl && !prefersReducedMotion) {
    const roles = [
      "Java Full Stack Developer",
      "Spring Boot Backend Builder",
      "CSE Undergraduate & Problem Solver"
    ];
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    const tick = () => {
      const current = roles[roleIdx];
      if (deleting) {
        charIdx -= 1;
        roleEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 36);
      } else {
        charIdx += 1;
        roleEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tick, 2200);
          return;
        }
        setTimeout(tick, 58);
      }
    };

    setTimeout(tick, 2400);
  }

  // 5. Skills Filter Tabs
  const filterBtns = document.querySelectorAll(".filter-btn");
  const skillCards = document.querySelectorAll(".skill-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("active", active);
        item.setAttribute("aria-selected", String(active));
      });

      skillCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  // 6. Scroll Reveal Observer
  const revealItems = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  }

  // 7. Toast Helper
  const toastEl = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  // 8. Project Detail Modal
  const modal = document.getElementById("projectModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalTag = document.getElementById("modalTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalSubtitle = document.getElementById("modalSubtitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalFeatures = document.getElementById("modalFeatures");
  const modalStack = document.getElementById("modalStack");
  const modalNote = document.getElementById("modalNote");
  let lastTrigger = null;

  function openProjectModal(key, triggerEl) {
    const data = projectDetails[key];
    if (!data || !modal) return;
    lastTrigger = triggerEl || null;

    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalSubtitle.textContent = data.subtitle;
    modalDesc.textContent = data.desc;

    modalFeatures.innerHTML = "";
    data.features.forEach((feature) => {
      const li = document.createElement("li");
      li.textContent = feature;
      modalFeatures.appendChild(li);
    });

    modalStack.innerHTML = "";
    data.stack.forEach((tech) => {
      const span = document.createElement("span");
      span.className = "tech-pill";
      span.textContent = tech;
      modalStack.appendChild(span);
    });

    modalNote.textContent = data.note;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  document.querySelectorAll(".project-modal-btn").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.project, btn));
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeProjectModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeProjectModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeProjectModal();
      setMobileMenu(false);
    }
  });

  // 9. Copy Email Button
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const text = copyBtn.dataset.copy || "varshamahesh126@gmail.com";
      try {
        await navigator.clipboard.writeText(text);
        showToast("Email copied to clipboard!");
      } catch {
        showToast(`Email: ${text}`);
      }
    });
  }

  // 10. Contact Form Handler
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const subject = document.getElementById("messageSubject").value.trim();
      const message = document.getElementById("messageBody").value.trim();

      if (!name || !email || !subject || !message) {
        showToast("Please fill in all fields before sending.");
        return;
      }

      const body = `Hi Varsha,\n\n${message}\n\nBest regards,\n${name} (${email})`;
      const mailtoUrl = `mailto:varshamahesh126@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      window.location.href = mailtoUrl;
      showToast("Opening your email client with your message...");
      contactForm.reset();
    });
  }
})();
