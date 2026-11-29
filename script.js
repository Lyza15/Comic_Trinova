(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ========================================================================
     Data
     ======================================================================== */

  const SCHEDULE_DATA = {
    day1: [
      {
        time: "10:30 — 11:00",
        title: "Opening Speech",
        description: "Q&A Session With Gilang Novrizal san",
      },
      {
        time: "11:30 — 12:30",
        title: "Muse Indonesia",
        description: "Anime Screening: Wandering Witch Elaina S2",
      },
      {
        time: "13:00 — 14:00",
        title: "BanG Dream! Girls Band Party!",
        description: "Talk Stage with Aiba Aina (Voice of Yukina Minato)",
      },
      {
        time: "14:20 — 15:30",
        title: "Cosplay Competition",
        description: "Cosplay competition for public",
      },
      {
        time: "15:30 — 17:30",
        title: "Main Stage Closed",
        description: "Main Stage Hall 6 closed for public",
      },
      {
        time: "17:30 — 19:00",
        title: "Concert",
        description: "BanG Dream! Girls Band Party! Live Performance Roselia",
      },
    ],
    day2: [
      {
        time: "12:00 — 13:00",
        title: "Hololive Talkshow",
        description: "Talk Stage with Motoaki Yanigo (Yagoo)",
      },
      {
        time: "13:00 — 14:00",
        title: "Stage Talkshow",
        description: "Ploopy animation: from sketch to screen",
      },
      {
        time: "13:30 — 14:30",
        title: "Hotpot Cinema",
        description: "Animation talkshow with Hotpot Cinema",
      },
      {
        time: "14:20 — 15:30",
        title: "Stage Panel",
        description: "Vestia Zeta & Kaela Kovalskia Talkshow",
      },
      {
        time: "16:30 — 17:30",
        title: "Main Stage Closed",
        description: "Main Stage Hall 6 closed for public",
      },
      {
        time: "17:30 — 19:00",
        title: "Concert",
        description: "Hololive Indonesia 7th anniversary Live",
      },
    ],
  };

  const CIRCLES_DATA = [
    { 
      name: "Fanmate", 
      type: "Original", 
      work: "Creator Community", 
      mark: "EN",
      image: "img/fanmate.jpg",
    },
    { 
      name: "KyouHobbyShop", 
      type: "Goods", 
      work: "Official Merchandise", 
      mark: "KH",
      image: "img/kyou.png",
    },
    { 
      name: "Shikisai", 
      type: "Illustration", 
      work: "Artbook, Manga, Goods",  
      mark: "SK",
      image: "img/shikisai.jpg", 
    },
    {
      name: "DG X Tahilalats",
      type: "Doujinshi",
      work: "Goods, Doujinshi, Top Up Platform",
      mark: "NC",
      image: "img/dgxtahilalats.jpg",
    },
    { 
      name: "Thania", 
      type: "Doujinshi", 
      work: "Doujinshi, Postcard, Goods", 
      mark: "OK",
      image: "img/thania.jpg",
    },
    { 
      name: "Hololive", 
      type: "Original", 
      work: "Official Merchandise, Plushies, Goods", 
      mark: "HL",
      image: "img/hololive.jpg",
    },
    { 
      name: "Phoenix Gramedia", 
      type: "Illustration", 
      work: "Novel Books, Manga, Goods", 
      mark: "PG",
      image: "img/phoenixgramedia.jpeg",
    },
    { 
      name: "Yumekawaya", 
      type: "Goods", 
      work: "Standees, Keychains, Acrylics", 
      mark: "YK",
      image: "img/yumekawaya.png"
    },
  ];

  /* ========================================================================
     Helpers
     ======================================================================== */

  const HTML_ESCAPE_MAP = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };

  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, (char) => HTML_ESCAPE_MAP[char]);
  }

  /* ========================================================================
     Loading Screen (Preloader)
     ======================================================================== */

  function initPreloader() {
    const preloader = document.querySelector("#preloader");
    const progressBar = document.querySelector("#preloader-bar");
    const percentLabel = document.querySelector("#preloader-percent");

    function finishLoading() {
      document.body.classList.remove("is-loading");
      document.body.classList.add("is-loaded");

      if (preloader) {
        preloader.classList.add("is-hidden");
        preloader.setAttribute("aria-hidden", "true");
      }
    }

    if (!preloader || prefersReducedMotion) {
      finishLoading();
      return;
    }

    const startTime = performance.now();
    const minDuration = 950;
    const maxFallback = 3000;
    let progress = 0;
    let pageLoaded = document.readyState === "complete";
    let isDone = false;

    function updateProgress(value) {
      progress = Math.min(100, Math.round(value));
      if (progressBar) progressBar.style.width = `${progress}%`;
      if (percentLabel) percentLabel.textContent = `${progress}%`;
    }

    function completePreloader() {
      if (isDone) return;
      isDone = true;
      updateProgress(100);
      window.setTimeout(finishLoading, 220);
    }

    window.addEventListener("load", () => {
      pageLoaded = true;
    });

    const fallbackTimer = window.setTimeout(() => {
      pageLoaded = true;
      completePreloader();
    }, maxFallback);

    function tick(now) {
      if (isDone) return;

      const elapsed = now - startTime;
      const target = pageLoaded ? 100 : 90;
      const step = Math.max(0.8, (target - progress) * 0.12);
      updateProgress(Math.min(target, progress + step));

      if (pageLoaded && elapsed >= minDuration && progress >= 98) {
        window.clearTimeout(fallbackTimer);
        completePreloader();
        return;
      }

      window.requestAnimationFrame(tick);
    }

    window.requestAnimationFrame(tick);
  }

  /* ========================================================================
     Scroll Progress & Header State
     ======================================================================== */

  function initScrollEffects() {
    const header = document.querySelector(".site-header");
    const progressBar = document.querySelector("#scroll-progress");
    let ticking = false;

    function updateScrollUI() {
      const scrollY = window.scrollY || window.pageYOffset;

      if (header) {
        header.classList.toggle("is-scrolled", scrollY > 40);
      }

      if (progressBar) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const percent = maxScroll > 0 ? Math.min(100, (scrollY / maxScroll) * 100) : 0;
        progressBar.style.width = `${percent}%`;
      }

      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateScrollUI);
          ticking = true;
        }
      },
      { passive: true }
    );

    updateScrollUI();
  }

  /* ========================================================================
     Scroll Reveal Animations
     ======================================================================== */

  function initScrollReveal() {
    const revealSelectors = [
      ".section-kicker",
      ".section-heading",
      ".about-grid > div",
      ".feature-card",
      ".ticket-card",
      ".catalog-tools",
      ".gallery-tile",
      ".register-aside",
      ".registration-form",
      ".venue-grid > div",
      ".venue-card",
      ".contact-inner > div",
      ".schedule-note",
      ".fine-print",
      ".catalog-note",
    ];

    const staggerGroups = [".feature-card", ".ticket-card", ".gallery-tile"];
    const targets = document.querySelectorAll(revealSelectors.join(", "));

    if (targets.length === 0) return;

    staggerGroups.forEach((selector) => {
      document.querySelectorAll(selector).forEach((el, index) => {
        el.style.setProperty("--reveal-delay", `${index * 90}ms`);
      });
    });

    targets.forEach((el) => el.classList.add("reveal"));

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ========================================================================
     Schedule Tabs
     ======================================================================== */

  function initSchedule() {
    const scheduleContainer = document.querySelector("#schedule");
    const dayTabs = document.querySelectorAll(".day-tab");

    if (!scheduleContainer || dayTabs.length === 0) return;

    function renderSchedule(dayKey) {
      const items = SCHEDULE_DATA[dayKey] || [];
      scheduleContainer.innerHTML = items
        .map(
          (item, index) => `
            <article class="event-row card-enter" style="--enter-delay: ${index * 55}ms">
              <div class="event-time">${escapeHtml(item.time)}</div>
              <div class="event-info">
                <h3>${escapeHtml(item.title)}</h3>
                <p>${escapeHtml(item.description)}</p>
              </div>
            </article>
          `
        )
        .join("");
    }

    dayTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        dayTabs.forEach((otherTab) => {
          otherTab.classList.remove("active");
          otherTab.setAttribute("aria-selected", "false");
        });

        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        renderSchedule(tab.dataset.day);
      });
    });

    renderSchedule("day1");
  }

  /* ========================================================================
     Circles Catalog (Search & Category Filter)
     ======================================================================== */

  function initCircles() {
    const circleGrid = document.querySelector("#circle-grid");
    const searchInput = document.querySelector("#circle-search");
    const filterButtons = document.querySelectorAll(".filter");

    if (!circleGrid || !searchInput) return;

    let activeFilter = "All";

    function renderCircles() {
      const query = searchInput.value.toLowerCase().trim();
      const filtered = CIRCLES_DATA.filter((circle) => {
        const matchesCategory = activeFilter === "All" || circle.type === activeFilter;
        const searchable = `${circle.name} ${circle.type} ${circle.work}`.toLowerCase();
        return matchesCategory && searchable.includes(query);
      });

      if (filtered.length === 0) {
        circleGrid.innerHTML =
          '<div class="empty-state card-enter">Belum ada circle yang cocok. Coba kata kunci atau kategori lain.</div>';
        return;
      }

      circleGrid.innerHTML = filtered
        .map(
          (circle, index) => `
            <article class="circle-card card-enter" style="--enter-delay: ${index * 45}ms">
              <div class="circle-art">
                ${circle.image
                  ? `<img src="${escapeHtml(circle.image)}" alt="${escapeHtml(circle.name)}" onerror="this.hidden=true;this.nextElementSibling.hidden=false;"><span hidden>${escapeHtml(circle.mark)}</span>`
                  : `<span>${escapeHtml(circle.mark)}</span>`}
              </div>
              <div class="circle-meta">
                <small>${escapeHtml(circle.type.toUpperCase())}</small>
                <h3>${escapeHtml(circle.name)}</h3>
                <p>${escapeHtml(circle.work)}</p>
              </div>
            </article>
          `
        )
        .join("");
    }

    searchInput.addEventListener("input", renderCircles);

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        filterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");
        activeFilter = button.dataset.filter || "All";
        renderCircles();
      });
    });

    renderCircles();
  }

  /* ========================================================================
     Mobile Navigation
     ======================================================================== */

  function initMobileNav() {
    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".main-nav");

    if (!menuButton || !nav) return;

    function setMenuOpen(isOpen) {
      nav.classList.toggle("open", isOpen);
      menuButton.setAttribute("aria-expanded", String(isOpen));
    }

    menuButton.addEventListener("click", () => {
      setMenuOpen(!nav.classList.contains("open"));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });
  }

  /* ========================================================================
     Background Music Toggle
     ======================================================================== */

  function initBackgroundMusic() {
    const audio = document.querySelector("#background-audio");
    const toggle = document.querySelector("#music-toggle");
    const status = document.querySelector("#music-status");

    if (!audio || !toggle || !status) return;

    function setPlayingState(isPlaying) {
      const label = isPlaying ? "Matikan backsound" : "Nyalakan backsound";
      toggle.setAttribute("aria-pressed", String(isPlaying));
      toggle.setAttribute("aria-label", label);
      toggle.title = label;
    }

    toggle.addEventListener("click", async () => {
      status.hidden = true;

      if (!audio.paused) {
        audio.pause();
        setPlayingState(false);
        return;
      }

      try {
        await audio.play();
        setPlayingState(true);
      } catch (error) {
        setPlayingState(false);
        status.textContent = "Audio belum tersedia. Tambahkan file audio/backsound.mp3.";
        status.hidden = false;
        console.error("Gagal memutar backsound Cominova.", error);
      }
    });
  }

  /* ========================================================================
     Registration Form (Client-Side Validation & Integration Notice)
     ======================================================================== */

  function initRegistrationForm() {
    const registrationForm = document.querySelector("#registration-form");
    const feedback = document.querySelector("#form-feedback");

    if (!registrationForm || !feedback) return;

    registrationForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!registrationForm.reportValidity()) return;

      feedback.textContent =
        "Form berhasil divalidasi di browser. Data belum terkirim ke panitia karena backend pendaftaran belum dihubungkan.";
      feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  /* ========================================================================
     Ticket Checkout
     ======================================================================== */

  function initTicketCheckout() {
    const checkout = document.querySelector("#ticket-checkout");
    if (!checkout) return;

    const ticketOptions = checkout.querySelectorAll('input[name="ticket"]');
    const quantityInput = checkout.querySelector("#ticket-quantity");
    const decreaseButton = checkout.querySelector("#quantity-minus");
    const increaseButton = checkout.querySelector("#quantity-plus");
    const summaryName = checkout.querySelector("#summary-ticket");
    const summaryQuantity = checkout.querySelector("#summary-quantity");
    const summaryPrice = checkout.querySelector("#summary-price");
    const summaryTotal = checkout.querySelector("#summary-total");
    const form = checkout.querySelector("#checkout-form");
    const feedback = checkout.querySelector("#checkout-feedback");

    const formatRupiah = (value) =>
      new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
      }).format(value);

    function updateSummary() {
      const selected = checkout.querySelector('input[name="ticket"]:checked');
      if (!selected) return;

      const quantity = Math.max(1, Math.min(10, Number(quantityInput.value) || 1));
      quantityInput.value = String(quantity);
      const price = Number(selected.dataset.price);
      const total = price * quantity;

      summaryName.textContent = selected.dataset.name;
      summaryQuantity.textContent = `${quantity} tiket`;
      summaryPrice.textContent = formatRupiah(price);
      summaryTotal.textContent = formatRupiah(total);
    }

    ticketOptions.forEach((option) => option.addEventListener("change", updateSummary));
    decreaseButton.addEventListener("click", () => {
      quantityInput.value = String(Math.max(1, Number(quantityInput.value) - 1));
      updateSummary();
    });
    increaseButton.addEventListener("click", () => {
      quantityInput.value = String(Math.min(10, Number(quantityInput.value) + 1));
      updateSummary();
    });
    quantityInput.addEventListener("change", updateSummary);

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const selected = checkout.querySelector('input[name="ticket"]:checked');
      const name = form.elements.fullname.value.trim();
      const paymentMethod = form.querySelector('input[name="payment"]:checked');
      const order = {
        name,
        email: form.elements.email.value.trim(),
        phone: form.elements.phone.value.trim(),
        ticket: selected.dataset.name,
        quantity: Number(quantityInput.value),
        total: Number(selected.dataset.price) * Number(quantityInput.value),
        method: paymentMethod.value,
        reference: `CNV-${Date.now().toString(36).toUpperCase()}`,
      };

      try {
        window.sessionStorage.setItem("cominovaPaymentOrder", JSON.stringify(order));
      } catch (error) {
        feedback.textContent = "Data pesanan tidak dapat disimpan di browser ini. Periksa pengaturan penyimpanan lalu coba lagi.";
        feedback.className = "checkout-feedback";
        console.error("Gagal menyimpan data pesanan Cominova.", error);
        return;
      }

      window.location.href = paymentMethod.value === "qris"
        ? "payment-confirmation.html"
        : "payment-method.html";
    });

    updateSummary();
  }

  /* ========================================================================
     Initialize App
     ======================================================================== */

  initPreloader();
  initScrollEffects();
  initScrollReveal();
  initSchedule();
  initCircles();
  initMobileNav();
  initBackgroundMusic();
  initRegistrationForm();
  initTicketCheckout();
})();
