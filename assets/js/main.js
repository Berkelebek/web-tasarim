(function () {
  "use strict";

  const qs = (selector, scope = document) => scope.querySelector(selector);
  const qsa = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const siteShell = qs("#siteShell");
  const header = qs("#siteHeader");
  const menuToggle = qs("#menuToggle");
  const mobileMenu = qs("#mobileMenu");
  const menuClose = mobileMenu ? qs("[data-menu-close]", mobileMenu) : null;
  const videoToggle = qs("[data-video-toggle]");
  const videoToggleLabel = videoToggle ? qs("[data-video-label]", videoToggle) : null;
  const heroVideo = qs("#heroVideo");
  const videoModal = qs("#videoModal");
  const videoFrame = qs("#videoFrame");
  const statsSection = qs(".stats");
  const carouselTrack = qs("[data-carousel-track]");
  const carouselPrev = qs("[data-carousel-prev]");
  const carouselNext = qs("[data-carousel-next]");
  const carouselProgress = qs("[data-carousel-progress]");
  const tabs = qsa("[data-tab]");
  const tabPanels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
  const numberFormatter = new Intl.NumberFormat("tr-TR");

  let lastFocusedElement = null;
  let menuFocusTimer = null;
  let heroPlayer = null;
  let heroResumeAfterModal = false;

  function onScrollHeader() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    }
  }

  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  function setPageInert(isInert) {
    if (siteShell) {
      siteShell.inert = isInert;
      return;
    }

    Array.from(document.body.children).forEach((element) => {
      if (element === mobileMenu || element.tagName === "SCRIPT") return;
      element.inert = isInert;
    });
  }

  function openMenu() {
    if (!mobileMenu || !menuToggle) return;

    lastFocusedElement = document.activeElement;
    mobileMenu.inert = false;
    mobileMenu.setAttribute("aria-hidden", "false");
    mobileMenu.classList.add("is-open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Menüyü kapat");
    document.body.classList.add("menu-open");

    setPageInert(true);

    window.clearTimeout(menuFocusTimer);
    menuFocusTimer = window.setTimeout(() => {
      if (menuClose && mobileMenu.classList.contains("is-open")) {
        menuClose.focus();
      }
    }, 80);
  }

  function closeMenu(restoreFocus = true) {
    if (!mobileMenu || !menuToggle || !mobileMenu.classList.contains("is-open")) return;

    window.clearTimeout(menuFocusTimer);
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Menüyü aç");
    document.body.classList.remove("menu-open");

    setPageInert(false);

    mobileMenu.inert = true;

    if (restoreFocus) {
      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
      } else {
        menuToggle.focus();
      }
    }
  }

  if (menuToggle && mobileMenu) {
    mobileMenu.inert = true;
    menuToggle.addEventListener("click", openMenu);
    menuClose?.addEventListener("click", () => closeMenu());

    qsa("[data-menu-link]", mobileMenu).forEach((link) => {
      link.addEventListener("click", () => closeMenu(false));
    });

    mobileMenu.addEventListener("keydown", (event) => {
      if (event.key !== "Tab") return;

      const focusable = qsa("a[href], button:not([disabled])", mobileMenu).filter(
        (element) => element.offsetParent !== null
      );

      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
        event.preventDefault();
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1060 && mobileMenu.classList.contains("is-open")) {
        closeMenu(false);
      }
    });
  }

  const revealItems = qsa(".reveal");

  if (revealItems.length) {
    if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
      );

      revealItems.forEach((item) => revealObserver.observe(item));
    }
  }

  const navLinks = qsa(".primary-nav a[href^='#']");
  const navSections = navLinks
    .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
    .filter(Boolean);

  if (navLinks.length && navSections.length && "IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          navLinks.forEach((link) => {
            const isActive = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("is-active", isActive);

            if (isActive) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-32% 0px -58% 0px", threshold: 0 }
    );

    navSections.forEach((section) => navObserver.observe(section));
  }

  function animateCounter(element) {
    const target = Number(element.dataset.target);

    if (!Number.isFinite(target)) return;

    if (prefersReducedMotion.matches) {
      element.textContent = numberFormatter.format(target);
      return;
    }

    const duration = 1500;
    const start = performance.now();

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = numberFormatter.format(Math.round(target * eased));

      if (progress < 1) {
        window.requestAnimationFrame(update);
      } else {
        element.textContent = numberFormatter.format(target);
      }
    }

    element.textContent = "0";
    window.requestAnimationFrame(update);
  }

  if (statsSection) {
    const counters = qsa(".counter", statsSection);

    if (counters.length) {
      if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
        counters.forEach((counter) => {
          counter.textContent = numberFormatter.format(Number(counter.dataset.target));
        });
      } else {
        let countersStarted = false;

        const counterObserver = new IntersectionObserver(
          (entries, observer) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting || countersStarted) return;
              countersStarted = true;
              counters.forEach(animateCounter);
              observer.disconnect();
            });
          },
          { threshold: 0.5 }
        );

        counterObserver.observe(statsSection);
      }
    }
  }

  function updateYear() {
    qsa("[data-current-year]").forEach((element) => {
      element.textContent = String(new Date().getFullYear());
    });
  }

  updateYear();

  const heroBgVideo = qs("#heroBgVideo");
  const modalVideoPlayer = qs("#modalVideoPlayer");
  let isHeroBgPlaying = true;

  function setHeroPlaying(isPlaying) {
    if (!heroVideo || !videoToggle) return;
    isHeroBgPlaying = isPlaying;

    heroVideo.classList.toggle("is-paused", !isPlaying);
    videoToggle.classList.toggle("is-playing", isPlaying);
    videoToggle.setAttribute(
      "aria-label",
      isPlaying ? "Tanıtım filmini duraklat" : "Tanıtım filmini oynat"
    );

    if (heroBgVideo) {
      if (isPlaying) {
        heroBgVideo.play().catch(() => {});
      } else {
        heroBgVideo.pause();
      }
    }
  }

  if (heroVideo && videoToggle) {
    videoToggle.classList.add("is-playing");
    videoToggle.setAttribute("aria-label", "Tanıtım filmini duraklat");

    if (heroBgVideo) {
      heroBgVideo.play().catch(() => {});
    }

    videoToggle.addEventListener("click", () => {
      setHeroPlaying(!isHeroBgPlaying);
    });
  }

  function openVideoModal() {
    if (!videoModal) return;

    if (videoModal.open) return;

    heroResumeAfterModal = isHeroBgPlaying;

    if (isHeroBgPlaying) {
      setHeroPlaying(false);
    }

    videoModal.showModal();
    document.body.classList.add("modal-open");

    if (modalVideoPlayer) {
      modalVideoPlayer.currentTime = 0;
      modalVideoPlayer.play().catch(() => {});
    }
  }

  function closeVideoModal() {
    if (!videoModal || !videoModal.open) return;
    videoModal.close();
  }

  qsa("[data-video-open]").forEach((button) => {
    button.addEventListener("click", openVideoModal);
  });

  qsa("[data-video-close]").forEach((button) => {
    button.addEventListener("click", closeVideoModal);
  });

  if (videoModal) {
    videoModal.addEventListener("click", (event) => {
      if (event.target === videoModal) {
        closeVideoModal();
      }
    });

    videoModal.addEventListener("close", () => {
      document.body.classList.remove("modal-open");

      if (modalVideoPlayer) {
        modalVideoPlayer.pause();
      }

      if (heroResumeAfterModal) {
        setHeroPlaying(true);
      }

      heroResumeAfterModal = false;
    });
  }

  function activateTab(index, moveFocus = false) {
    tabs.forEach((tab, tabIndex) => {
      const isActive = tabIndex === index;
      const panel = tabPanels[tabIndex];

      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
      tab.tabIndex = isActive ? 0 : -1;

      if (panel) {
        panel.hidden = !isActive;
      }
    });

    if (moveFocus) {
      tabs[index]?.focus();
    }
  }

  if (tabs.length) {
    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(index));
      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;

        if (event.key === "ArrowRight") {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === "ArrowLeft") {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = tabs.length - 1;
        }

        if (nextIndex === null) return;

        event.preventDefault();
        activateTab(nextIndex, true);
      });
    });
  }

  if (carouselTrack && carouselPrev && carouselNext) {
    let dragStartX = 0;
    let dragStartScroll = 0;
    let isDragging = false;
    let scrollFrame = null;

    function getCarouselStep() {
      const firstSlide = carouselTrack.firstElementChild;

      if (!firstSlide) return carouselTrack.clientWidth * 0.8;

      const gap = Number.parseFloat(window.getComputedStyle(carouselTrack).columnGap) || 18;
      return firstSlide.getBoundingClientRect().width + gap;
    }

    function updateCarousel() {
      const maxScroll = carouselTrack.scrollWidth - carouselTrack.clientWidth;
      const ratio = maxScroll > 0 ? carouselTrack.scrollLeft / maxScroll : 0;

      carouselPrev.disabled = carouselTrack.scrollLeft <= 2;
      carouselNext.disabled = maxScroll > 0 && carouselTrack.scrollLeft >= maxScroll - 2;

      if (carouselProgress) {
        const visibleRatio = carouselTrack.scrollWidth
          ? carouselTrack.clientWidth / carouselTrack.scrollWidth
          : 1;
        const thumbWidth = Math.min(Math.max(visibleRatio * 100, 9), 100);
        const travel = thumbWidth < 100 ? ((100 - thumbWidth) / thumbWidth) * 100 : 0;

        carouselProgress.style.width = `${thumbWidth}%`;
        carouselProgress.style.transform = `translateX(${ratio * travel}%)`;
      }

      scrollFrame = null;
    }

    function requestCarouselUpdate() {
      if (scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(updateCarousel);
    }

    function scrollCarousel(direction) {
      carouselTrack.scrollBy({
        left: getCarouselStep() * direction,
        behavior: prefersReducedMotion.matches ? "auto" : "smooth"
      });
    }

    carouselPrev.addEventListener("click", () => scrollCarousel(-1));
    carouselNext.addEventListener("click", () => scrollCarousel(1));
    carouselTrack.addEventListener("scroll", requestCarouselUpdate, { passive: true });

    carouselTrack.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      scrollCarousel(event.key === "ArrowRight" ? 1 : -1);
    });

    carouselTrack.addEventListener("dragstart", (event) => event.preventDefault());

    carouselTrack.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "touch" || event.button !== 0) return;

      dragStartX = event.clientX;
      dragStartScroll = carouselTrack.scrollLeft;
      isDragging = false;
      carouselTrack.setPointerCapture?.(event.pointerId);
    });

    carouselTrack.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch" || !carouselTrack.hasPointerCapture?.(event.pointerId)) {
        return;
      }

      const distance = event.clientX - dragStartX;

      if (Math.abs(distance) > 6) {
        isDragging = true;
        carouselTrack.classList.add("is-dragging");
      }

      if (isDragging) {
        carouselTrack.scrollLeft = dragStartScroll - distance;
      }
    });

    function endCarouselDrag(event) {
      if (event?.pointerType === "touch") return;

      if (carouselTrack.hasPointerCapture?.(event.pointerId)) {
        carouselTrack.releasePointerCapture(event.pointerId);
      }

      if (isDragging) {
        carouselTrack.classList.remove("is-dragging");
      }

      isDragging = false;
    }

    carouselTrack.addEventListener("pointerup", endCarouselDrag);
    carouselTrack.addEventListener("pointercancel", endCarouselDrag);

    window.addEventListener("resize", requestCarouselUpdate);
    updateCarousel();
  }

  function setupPanelIdentity() {
      const nameEl = qs("#headerUserName");
      if (!nameEl) return;

      const path = window.location.pathname.toLowerCase();
      let role = "student";
      if (path.includes("admin")) role = "admin";
      else if (path.includes("ogretmen")) role = "teacher";

      let session = null;
      try {
        session = JSON.parse(window.localStorage.getItem("ktu_auth_user") || "null");
      } catch (error) {
        session = null;
      }
      if (session && ["student", "teacher", "admin"].includes(session.role)) {
        role = session.role;
      }

      function readList(key) {
        try {
          const value = JSON.parse(window.localStorage.getItem(key) || "[]");
          return Array.isArray(value) ? value : [];
        } catch (error) {
          return [];
        }
      }

      const defaults = {
        student: { name: "Burak ARSLAN", role: "Öğrenci · 412984" },
        teacher: { name: "Doç. Dr. Selçuk ÖZTÜRK", role: "Akademik Personel · AK-10831" },
        admin: { name: "Yönetici / BİDB", role: "Sistem Yöneticisi · admin" }
      };

      let displayName = defaults[role].name;
      let displayRole = defaults[role].role;
      const username = session && session.username ? String(session.username) : "";

      if (role === "student" && username) {
        const record = readList("ktu_admin_students_v2").find((item) => String(item.no) === username);
        if (record) {
          displayName = record.name || displayName;
          displayRole = "Öğrenci · " + record.no;
        }
      } else if (role === "teacher" && username) {
        const record = readList("ktu_admin_teachers_v2").find((item) => {
          const no = String(item.no || "").toLowerCase();
          return no === username.toLowerCase() || no + "@ktu.edu.tr" === username.toLowerCase();
        });
        if (record) {
          displayName = (record.title ? record.title + " " : "") + record.name;
          displayRole = "Akademik Personel · " + record.no;
        }
      }

      const initialsSource = displayName.split(/\s+/).filter((part) => part.length > 1).slice(-2);
      const initials = initialsSource.map((part) => part.charAt(0)).join("").toUpperCase() || "KTU";
      const safeInitials = initials.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><rect width="96" height="96" rx="48" fill="#005a9c"/><text x="48" y="60" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="34" font-weight="700" fill="#ffffff">' + safeInitials + '</text></svg>';
      const avatarSrc = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);

      [
        [nameEl, displayName],
        [qs("#headerUserRole"), displayRole],
        [qs("#mobileHeaderUserName"), displayName],
        [qs("#mobileHeaderUserRole"), displayRole]
      ].forEach(([element, value]) => {
        if (element) element.textContent = value;
      });

      [qs("#headerUserAvatar"), qs("#mobileHeaderUserAvatar")].forEach((image) => {
        if (!image) return;
        image.src = avatarSrc;
        image.alt = displayName + " profil resmi";
      });
    }

    setupPanelIdentity();
    window.addEventListener("storage", (event) => {
      if (["ktu_auth_user", "ktu_admin_students_v2", "ktu_admin_teachers_v2"].includes(event.key)) {
        setupPanelIdentity();
      }
    });
  })();
