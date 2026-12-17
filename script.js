document.addEventListener("DOMContentLoaded", () => {
  const projectCards = document.querySelectorAll(".ProjectCard");
  const viewMoreBtn = document.querySelector(".ViewMoreProjectsBtn");

  // Show only the first 6 cards initially
  const visibleCount = 6;

  function showInitialCards() {
    projectCards.forEach((card, index) => {
      if (index < visibleCount) {
        card.classList.add("visible");
      } else {
        card.classList.remove("visible");
      }
    });
    viewMoreBtn.textContent = "View More"; // Reset button text
  }

  function showAllCards() {
    projectCards.forEach((card) => card.classList.add("visible"));
    viewMoreBtn.textContent = "View Less"; // Update button text
  }

  // Initially show only the first 6 cards
  showInitialCards();

  // Add click event to toggle between "View More" and "Show Less"
  viewMoreBtn.addEventListener("click", () => {
    const allVisible = Array.from(projectCards).every((card) =>
      card.classList.contains("visible")
    );

    if (allVisible) {
      showInitialCards(); // If all are visible, revert to initial view
    } else {
      showAllCards(); // If not all are visible, show all cards
    }
  });
});
// footer linking

  
 // Wait for the DOM to load
 document.addEventListener("DOMContentLoaded", () => {
  // Initialize AOS
  AOS.init({
    duration: 1000, // Animation duration in milliseconds
    easing: 'ease-in-out', // Animation easing function
    once: false, // Whether animation should happen only once
    mirror: true // Whether elements should animate out while scrolling past them
  });
});
// Function to load header and footer and execute a callback after loading
function loadComponent(file, elementId, callback) {
  fetch(file)
      .then(response => response.text())
      .then(data => {
          document.getElementById(elementId).innerHTML = data;
          if (callback) callback(); 
      })
      .catch(error => console.error(`Error loading ${file}:`, error));
}

// Load header and footer when the page loads
document.addEventListener("DOMContentLoaded", function () {
  loadComponent("header.html", "header-placeholder", function () {
      // Now that the header is loaded, we can add event listeners
      const menuToggle = document.getElementById("mobile-menu-toggle");
      const navigation = document.getElementById("site-navigation");
      const menuItems = document.querySelectorAll("#site-navigation a"); // Select menu links
      const header = document.getElementById("masthead"); // Ensure header is selected after loading

      if (!menuToggle || !navigation) {
          console.error("Menu toggle button or navigation not found!");
          return;
      }

      // Toggle menu on hamburger click
      menuToggle.addEventListener("click", function () {
          navigation.classList.toggle("toggled");
          const isExpanded = navigation.classList.contains("toggled");
          menuToggle.setAttribute("aria-expanded", isExpanded);
      });

      // Close menu when clicking a menu item
      menuItems.forEach(item => {
          item.addEventListener("click", function () {
              navigation.classList.remove("toggled"); // Hide the menu
              menuToggle.setAttribute("aria-expanded", "false");
          });
      });

      // Scroll event listener (now inside the header load callback)
      if (header) {
          window.addEventListener("scroll", function () {
              if (window.scrollY > 50) {
                  header.classList.add("scrolled");
              } else {
                  header.classList.remove("scrolled");
              }
          });
      } else {
          console.error("Header element not found after loading!");
      }
  });

  loadComponent("footer.html", "footer");
});
document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Preloader ---------- */
  const preloader = document.getElementById("preloader");
  window.addEventListener("load", () => setTimeout(() => preloader.classList.add("hidden"), 400));
  setTimeout(() => preloader.classList.add("hidden"), 3000); // safety fallback

  /* ---------- AOS ---------- */
  if (window.AOS) {
    AOS.init({ duration: 900, easing: "ease-out-cubic", once: true, offset: 60 });
  }

  /* ---------- Typing effect ---------- */
  const roles = [
    "Software Engineer",
    "WordPress Developer",
    "Front-End Developer",
    "Figma to Code Specialist",
    "Freelance Web Developer",
  ];
  const typedEl = document.getElementById("typed");
  let roleIndex = 0, charIndex = 0, deleting = false;

  function type() {
    const current = roles[roleIndex];
    typedEl.textContent = current.substring(0, charIndex);

    if (!deleting && charIndex < current.length) {
      charIndex++;
      setTimeout(type, 80);
    } else if (deleting && charIndex > 0) {
      charIndex--;
      setTimeout(type, 40);
    } else {
      deleting = !deleting;
      if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(type, deleting ? 1800 : 300);
    }
  }
  type();

  /* ---------- Header, progress bar, back-to-top, timeline ---------- */
  const header = document.getElementById("header");
  const progress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const timeline = document.querySelector(".timeline");
  const timelineProgress = document.getElementById("timelineProgress");

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    header.classList.toggle("scrolled", scrollTop > 50);
    backToTop.classList.toggle("show", scrollTop > 600);
    progress.style.width = (scrollTop / docHeight) * 100 + "%";

    if (timeline) {
      const rect = timeline.getBoundingClientRect();
      const start = window.innerHeight * 0.7;
      const pct = Math.min(Math.max((start - rect.top) / rect.height, 0), 1);
      timelineProgress.style.height = pct * 100 + "%";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Active nav link ---------- */
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) =>
            link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id)
          );
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => navObserver.observe(s));

  /* ---------- Mobile menu ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("open");
    nav.classList.toggle("open");
    document.body.classList.toggle("no-scroll");
  });
  navLinks.forEach((link) =>
    link.addEventListener("click", () => {
      menuToggle.classList.remove("open");
      nav.classList.remove("open");
      document.body.classList.remove("no-scroll");
    })
  );

  /* ---------- Counters ---------- */
  const counters = document.querySelectorAll(".counter");
  const counterObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = +el.dataset.target;
        const duration = 1500;
        const startTime = performance.now();
        function tick(now) {
          const p = Math.min((now - startTime) / duration, 1);
          el.textContent = Math.floor(p * target);
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = target;
        }
        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((c) => counterObserver.observe(c));

  /* ---------- Project image fallback (if a screenshot is missing) ---------- */
  document.querySelectorAll(".project-img img").forEach((img) => {
    const fallback = () => {
      const name = img.closest(".project-card").querySelector("h3").textContent;
      const ph = document.createElement("div");
      ph.className = "project-placeholder";
      ph.textContent = name;
      img.replaceWith(ph);
    };
    if (img.complete && img.naturalWidth === 0) fallback();
    else img.addEventListener("error", fallback);
  });

  /* ---------- Portfolio filter + View More ---------- */
  const INITIAL_COUNT = 9;
  const cards = Array.from(document.querySelectorAll(".project-card"));
  const filterBtns = document.querySelectorAll(".filter-btn");
  const viewMoreBtn = document.getElementById("viewMoreBtn");
  const viewMoreWrap = viewMoreBtn.parentElement;
  let currentFilter = "all";
  let expanded = false;

  function renderProjects() {
    const matched = cards.filter(
      (c) => currentFilter === "all" || c.dataset.category === currentFilter
    );
    cards.forEach((c) => c.classList.add("is-hidden"));
    matched.forEach((c, i) => {
      if (expanded || i < INITIAL_COUNT) {
        c.classList.remove("is-hidden");
        c.style.animationDelay = (i % INITIAL_COUNT) * 0.06 + "s";
        // restart entry animation
        c.style.animationName = "none";
        void c.offsetWidth;
        c.style.animationName = "";
      }
    });
    viewMoreWrap.classList.toggle("hide", matched.length <= INITIAL_COUNT);
    viewMoreBtn.classList.toggle("expanded", expanded);
    viewMoreBtn.firstChild.textContent = expanded ? "View Less " : "View More ";
  }

  filterBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      expanded = false;
      renderProjects();
    })
  );

  viewMoreBtn.addEventListener("click", () => {
    expanded = !expanded;
    renderProjects();
    if (!expanded) document.getElementById("portfolio").scrollIntoView({ behavior: "smooth" });
  });

  renderProjects();

  /* ---------- 3D tilt on project cards (desktop only) ---------- */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    cards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-8px)`;
      });
      card.addEventListener("mouseleave", () => (card.style.transform = ""));
    });
  }

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
});
