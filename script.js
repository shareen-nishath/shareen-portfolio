/* ==========================================================================
   Shareen Nishath S — Upgraded Portfolio Interactivity & Animations
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Interactive Neural Constellation Canvas Background
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("neuralCanvas");
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;
    const pointer = { x: null, y: null, radius: 140 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(Math.floor((width * height) / 24000), 58);
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.36,
        r: Math.random() * 1.8 + 1,
        hue: i % 4 === 0 ? "92, 195, 209" : "156, 140, 255"
      }));
    };

    const step = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Subtle pointer repulsion/attraction halo
        if (pointer.x !== null) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < pointer.radius && dist > 0) {
            const force = (pointer.radius - dist) / pointer.radius;
            p.x += (dx / dist) * force * 0.6;
            p.y += (dy / dist) * force * 0.6;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, 0.55)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.14;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(156, 140, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(step);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    }, { passive: true });
    window.addEventListener("pointerleave", () => {
      pointer.x = null;
      pointer.y = null;
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(step);
      }
    });

    resize();
    rafId = requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------------
     2. Scroll Progress, Navbar State, Back-To-Top Ring & Timeline Rail
     ------------------------------------------------------------------------ */
  const scrollProgress = document.getElementById("scrollProgress");
  const topbar = document.getElementById("topbar");
  const backToTop = document.getElementById("backToTop");
  const ringFill = document.getElementById("ringFill");
  const timeline = document.getElementById("timeline");
  const timelineProgress = document.getElementById("timelineProgress");
  const RING_CIRCUMFERENCE = 2 * Math.PI * 19; // ~119.38

  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

    if (scrollProgress) scrollProgress.style.width = `${ratio * 100}%`;
    if (topbar) topbar.classList.toggle("scrolled", scrollTop > 24);
    if (backToTop) backToTop.classList.toggle("visible", scrollTop > 380);
    if (ringFill) ringFill.style.strokeDashoffset = `${RING_CIRCUMFERENCE * (1 - ratio)}`;

    if (timeline && timelineProgress) {
      const rect = timeline.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.65;
      const progress = Math.max(0, Math.min(1, (viewportMid - rect.top) / rect.height));
      timelineProgress.style.height = `${progress * 100}%`;
    }
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     3. Scroll-Spy Navigation Highlight
     ------------------------------------------------------------------------ */
  const navLinks = document.querySelectorAll(".nav-desktop a[data-nav]");
  const observedSections = Array.from(navLinks)
    .map((link) => document.getElementById(link.dataset.nav))
    .filter(Boolean);

  if (observedSections.length && "IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.dataset.nav === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    observedSections.forEach((sec) => spy.observe(sec));
  }

  /* ------------------------------------------------------------------------
     4. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileBackdrop = document.getElementById("mobileBackdrop");
  const drawerClose = document.getElementById("drawerClose");

  const setDrawer = (open) => {
    if (!menuToggle || !mobileDrawer || !mobileBackdrop) return;
    menuToggle.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.classList.toggle("open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    mobileBackdrop.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.contains("open");
      setDrawer(!isOpen);
    });
  }
  if (drawerClose) {
    drawerClose.addEventListener("click", () => setDrawer(false));
  }
  if (mobileBackdrop) {
    mobileBackdrop.addEventListener("click", () => setDrawer(false));
  }
  if (mobileDrawer) {
    mobileDrawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setDrawer(false));
    });
  }
  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) setDrawer(false);
  });

  /* ------------------------------------------------------------------------
     5. Typewriter Role Cycling
     ------------------------------------------------------------------------ */
  const typewriterEl = document.getElementById("typewriter");
  if (typewriterEl && !prefersReducedMotion) {
    const roles = [
      "AI & ML Engineer",
      "Computer Vision Builder",
      "AI Full-Stack Developer",
      "Data Analyst"
    ];
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    const tick = () => {
      const current = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        typewriterEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tick, 1850);
          return;
        }
        setTimeout(tick, 68);
      } else {
        charIdx--;
        typewriterEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 38);
      }
    };

    setTimeout(tick, 1900);
  }

  /* ------------------------------------------------------------------------
     6. Cursor Spotlight Cards & 3D Tilt Hero Card & Magnetic Buttons
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  const heroCard = document.getElementById("heroCard");
  if (heroCard && !prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    heroCard.addEventListener("pointermove", (e) => {
      const rect = heroCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      heroCard.style.transform = `rotateY(${x * 11}deg) rotateX(${-y * 11}deg) translateZ(6px)`;
    });
    heroCard.addEventListener("pointerleave", () => {
      heroCard.style.transform = "rotateY(0deg) rotateX(0deg) translateZ(0px)";
    });
  }

  if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Scroll Reveal, Count-Up Stats & Education Progress Bars
     ------------------------------------------------------------------------ */
  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    const duration = 1200;

    if (prefersReducedMotion) {
      el.textContent = `${target.toFixed(decimals)}${suffix}`;
      return;
    }

    const start = performance.now();
    const frame = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = target * eased;
      el.textContent = `${val.toFixed(decimals)}${suffix}`;
      if (t < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };

  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");

          entry.target.querySelectorAll("[data-count]").forEach((num) => {
            if (!num.dataset.counted) {
              num.dataset.counted = "true";
              animateCounter(num);
            }
          });

          entry.target.querySelectorAll(".edu-progress-bar span").forEach((bar) => {
            bar.style.width = `${bar.dataset.width}%`;
          });

          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14 }
    );

    document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
    document.querySelectorAll("[data-count]").forEach(animateCounter);
    document.querySelectorAll(".edu-progress-bar span").forEach((bar) => {
      bar.style.width = `${bar.dataset.width}%`;
    });
  }

  /* ------------------------------------------------------------------------
     8. Interactive Filter Tabs (Skills & Certifications)
     ------------------------------------------------------------------------ */
  const bindFilter = (btnSelector, itemSelector, attrName, itemAttr) => {
    const buttons = document.querySelectorAll(btnSelector);
    const items = document.querySelectorAll(itemSelector);

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset[attrName];

        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });

        items.forEach((item) => {
          const categories = (item.dataset[itemAttr] || "").split(" ");
          const match = filter === "all" || categories.includes(filter);
          item.classList.toggle("hidden-item", !match);
          if (match) {
            item.classList.add("visible");
          }
        });
      });
    });
  };

  bindFilter("[data-skill-filter]", "#skillGrid .skill-card", "skillFilter", "category");
  bindFilter("[data-project-filter]", "#projectGrid .project-card", "projectFilter", "projectCat");
  bindFilter("[data-cert-filter]", "#certGrid .cert-card", "certFilter", "certCat");

  /* ------------------------------------------------------------------------
     9. Project Case Study Modal
     ------------------------------------------------------------------------ */
  const projectData = {
    mot: {
      eyebrow: "01 / COMPUTER VISION CASE STUDY",
      title: "Multi-Object Tracking & Counting System (MOT Counter)",
      image: "assets/project-mot-counter.jpg",
      imageAlt: "Multi-Object Tracking and Vehicle Counting System visual showing YOLOv8 bounding boxes and IN/OUT line-crossing counting",
      desc: "An end-to-end computer vision vehicle counting pipeline powered by YOLOv8 detection and ByteTrack multi-object tracking, validated against manual counts and wrapped in an interactive Streamlit analytics dashboard.",
      arch: ["Video Frames (OpenCV)", "YOLOv8 Detection", "ByteTrack Unique IDs", "Line-Crossing IN / OUT", "Streamlit Dashboard"],
      bullets: [
        "Developed a YOLOv8 and ByteTrack vehicle counting pipeline, tested against manual counts.",
        "Implemented unique ID tracking and line-crossing IN/OUT counting to prevent duplicate counts.",
        "Built a Streamlit dashboard with metrics, annotated video, downloadable reports and evaluation visuals."
      ],
      tags: ["Python", "YOLOv8", "ByteTrack", "OpenCV", "Streamlit"],
      link: "https://github.com/shareen-nishath/multi-object-tracking-counting",
      linkText: "View Repository on GitHub ↗"
    },
    loan: {
      eyebrow: "02 / MACHINE LEARNING CASE STUDY",
      title: "Loan Approval Predictor",
      image: "assets/project-loan-predictor.jpg",
      imageAlt: "Loan Approval Predictor analytics visual showing Logistic Regression curve and confidence gauge",
      desc: "An end-to-end AI/ML application trained with Logistic Regression, Pandas, and Scikit-learn to evaluate loan approval eligibility from applicant financial and personal information, served through FastAPI and Streamlit.",
      arch: ["Applicant Input (Streamlit)", "FastAPI REST Endpoint", "Logistic Regression Model", "Real-Time Eligibility Result"],
      bullets: [
        "Trained a Logistic Regression model to predict loan approval from applicant financial and personal data.",
        "Served model predictions through a FastAPI backend with REST endpoints.",
        "Designed an interactive Streamlit interface for entering applicant details and viewing results in real time."
      ],
      tags: ["Python", "Pandas", "Scikit-learn", "FastAPI", "Streamlit"],
      link: "https://github.com/shareen-nishath/loan_approval_predictor",
      linkText: "View Repository on GitHub ↗"
    },
    ecommerce: {
      eyebrow: "03 / FULL-STACK WEB CASE STUDY",
      title: "E-Commerce Web Application",
      image: "assets/project-ecommerce.jpg",
      imageAlt: "E-Commerce Web Application showcase visual featuring React storefront mockup and Strapi headless CMS flow",
      desc: "A responsive full-stack storefront built with React.js and Tailwind CSS, backed by headless Strapi CMS, Axios REST API integration, JWT-based user authentication, and SQLite persistence.",
      arch: ["React.js + Tailwind UI", "Axios REST Client", "JWT Auth + Strapi CMS", "SQLite Database"],
      bullets: [
        "Developed a responsive e-commerce web app using React.js, JavaScript, HTML, CSS and Tailwind CSS.",
        "Integrated headless Strapi CMS and used Axios REST APIs to display dynamic product data.",
        "Worked with JWT authentication and SQLite for user authentication and backend data handling."
      ],
      tags: ["React.js", "Tailwind CSS", "Strapi CMS", "Axios", "JWT Auth", "SQLite"],
      link: "https://github.com/shareen-nishath/ecommerce-flask",
      linkText: "View Related Work on GitHub ↗"
    }
  };

  const modal = document.getElementById("projectModal");
  const modalImage = document.getElementById("modalImage");
  const modalEyebrow = document.getElementById("modalEyebrow");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalArch = document.getElementById("modalArch");
  const modalBullets = document.getElementById("modalBullets");
  const modalTags = document.getElementById("modalTags");
  const modalLink = document.getElementById("modalLink");
  const modalClose = document.getElementById("modalClose");
  const modalDone = document.getElementById("modalDone");
  let lastFocused = null;

  const openModal = (key) => {
    const data = projectData[key];
    if (!data || !modal) return;
    lastFocused = document.activeElement;

    if (modalImage) {
      modalImage.src = data.image;
      modalImage.alt = data.imageAlt;
    }
    modalEyebrow.textContent = data.eyebrow;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;

    modalArch.innerHTML = data.arch
      .map((step, i) => `<span class="arch-step">${step}</span>${i < data.arch.length - 1 ? '<span class="arch-arrow">→</span>' : ""}`)
      .join("");

    modalBullets.innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join("");
    modalTags.innerHTML = data.tags.map((t) => `<span>${t}</span>`).join("");
    modalLink.href = data.link;
    modalLink.textContent = data.linkText;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  };

  const closeModal = () => {
    if (!modal || !modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  };

  document.querySelectorAll("[data-project]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.project));
  });
  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalDone) modalDone.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeCertModal();
      setDrawer(false);
    } else if (certModal && certModal.classList.contains("open")) {
      if (e.key === "ArrowRight") stepCert(1);
      if (e.key === "ArrowLeft") stepCert(-1);
    }
  });

  /* ------------------------------------------------------------------------
     9b. Certificate Lightbox Viewer Modal (Prev / Next / Verify / Zoom)
     ------------------------------------------------------------------------ */
  const certList = [
    {
      id: "tnsif",
      issuer: "ACCENTURE × TNS INDIA FOUNDATION",
      title: "Artificial Intelligence and Machine Learning (C2TC)",
      meta: "Campus to Technical Careers Program (C2TC) · Certificate ID: T160300119 · Covers DSA, Python, Machine Learning, Deep Learning, NLP, Gen AI & Soft Skills.",
      image: "assets/certificates/cert-tnsif-aiml.jpg",
      alt: "Accenture and TNS India Foundation C2TC certificate in Artificial Intelligence and Machine Learning"
    },
    {
      id: "infosys",
      issuer: "INFOSYS SPRINGBOARD × ICT ACADEMY",
      title: "Certificate Course on Data Analytics",
      meta: "Completed 07 September 2026 – 01 October 2026 · Grade B · C.No: G-2026-G6047-0021 · Infosys Springboard Livelihood Program.",
      image: "assets/certificates/cert-infosys-data-analytics.jpg",
      alt: "Infosys Springboard Livelihood and ICT Academy Certificate of Recognition in Data Analytics"
    },
    {
      id: "iahv",
      issuer: "IAHV × TEKNOTURF",
      title: "Data Analytics and AI Transformation",
      meta: "Certificate of Internship · RDBMS & SQL (MySQL), Python Essentials, Data Processing (Pandas), EDA & Visualization, AI/ML for Data Analytics, GenAI Fundamentals & Capstone Project.",
      image: "assets/certificates/cert-iahv-data-ai.jpg",
      alt: "IAHV and TEKNOTURF Certificate of Internship in Data Analytics and AI Transformation"
    },
    {
      id: "msme",
      issuer: "MSME — TDC (PPDC), AGRA",
      title: "Artificial Intelligence & Machine Learning",
      meta: "Ministry of Micro, Small and Medium Enterprises, Govt. of India · 18–21 Feb 2025 · Reg. No: 213403 · No. PPDC/Trg./OSP/2024-25/22046.",
      image: "assets/certificates/cert-msme-aiml.jpg",
      alt: "MSME Technology Development Centre PPDC certificate in Artificial Intelligence and Machine Learning"
    },
    {
      id: "ibm-java",
      issuer: "IBM DEVELOPER SKILL NETWORK",
      title: "Java Full Stack Developer Course",
      meta: "Professional Certification Program from IBM · Certificate ID: JFS-HDS-8548 · Issued by IBM India Pvt Ltd.",
      image: "assets/certificates/cert-ibm-java-fullstack.jpg",
      alt: "IBM Developer Skill Network certificate for Java Full Stack Developer Course"
    },
    {
      id: "ibm-python",
      issuer: "IBM CAREER EDUCATION PROGRAM",
      title: "Introduction to Python (CEPYT1IN)",
      meta: "Issued March 14, 2024 · Certificate ID: 07954536a5e049ebbf047806199db82e · Powered by IBM Developer Skills Network.",
      image: "assets/certificates/cert-ibm-python.jpg",
      alt: "IBM Career Education Program certificate for Introduction to Python"
    }
  ];

  const certModal = document.getElementById("certModal");
  const certModalImage = document.getElementById("certModalImage");
  const certModalIssuer = document.getElementById("certModalIssuer");
  const certModalTitle = document.getElementById("certModalTitle");
  const certModalMeta = document.getElementById("certModalMeta");
  const certModalCounter = document.getElementById("certModalCounter");
  const certFullLink = document.getElementById("certFullLink");
  const certModalClose = document.getElementById("certModalClose");
  const certModalDone = document.getElementById("certModalDone");
  const certPrev = document.getElementById("certPrev");
  const certNext = document.getElementById("certNext");
  let currentCertIndex = 0;
  let lastCertFocus = null;

  const renderCertModal = (idx) => {
    const item = certList[idx];
    if (!item || !certModal) return;
    currentCertIndex = idx;
    certModalImage.src = item.image;
    certModalImage.alt = item.alt;
    certModalIssuer.textContent = item.issuer;
    certModalTitle.textContent = item.title;
    certModalMeta.textContent = item.meta;
    certModalCounter.textContent = `${idx + 1} / ${certList.length}`;
    certFullLink.href = item.image;
  };

  const openCertModal = (id) => {
    const idx = certList.findIndex((c) => c.id === id);
    if (idx === -1 || !certModal) return;
    lastCertFocus = document.activeElement;
    renderCertModal(idx);
    certModal.classList.add("open");
    certModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    certModalClose.focus();
  };

  const closeCertModal = () => {
    if (!certModal || !certModal.classList.contains("open")) return;
    certModal.classList.remove("open");
    certModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastCertFocus) lastCertFocus.focus();
  };

  const stepCert = (dir) => {
    const next = (currentCertIndex + dir + certList.length) % certList.length;
    renderCertModal(next);
  };

  document.querySelectorAll("[data-cert-id]").forEach((btn) => {
    btn.addEventListener("click", () => openCertModal(btn.dataset.certId));
  });
  if (certModalClose) certModalClose.addEventListener("click", closeCertModal);
  if (certModalDone) certModalDone.addEventListener("click", closeCertModal);
  if (certPrev) certPrev.addEventListener("click", () => stepCert(-1));
  if (certNext) certNext.addEventListener("click", () => stepCert(1));
  if (certModal) {
    certModal.addEventListener("click", (e) => {
      if (e.target === certModal) closeCertModal();
    });
  }

  /* ------------------------------------------------------------------------
     10. One-Click Copy to Clipboard + Toast Notification
     ------------------------------------------------------------------------ */
  const toast = document.getElementById("toast");
  let toastTimer = null;

  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  };

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      const msg = btn.dataset.label || "Copied!";
      try {
        await navigator.clipboard.writeText(value);
        showToast(`✓ ${msg}`);
      } catch {
        const temp = document.createElement("textarea");
        temp.value = value;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        showToast(`✓ ${msg}`);
      }
    });
  });

  /* ------------------------------------------------------------------------
     11. Quick Contact Form (Zero-backend mailto composer)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const message = document.getElementById("senderMessage").value.trim();

      if (!name || !email || !message) {
        showToast("Please fill in your name, email, and message.");
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Hi Shareen,\n\n${message}\n\n— ${name}\n${email}`);
      window.location.href = `mailto:shareennishath02@gmail.com?subject=${subject}&body=${body}`;
      showToast("Opening your email client with the drafted message!");
    });
  }
})();
