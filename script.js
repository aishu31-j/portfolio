(function () {
  "use strict";

  /* -------------------------------------------------------
     LINKS: the one place to edit URLs.
     An empty string hides that link everywhere on the page,
     so nothing ever points to a dead URL.
     ------------------------------------------------------- */
  var LINKS = {
    github: "https://github.com/aishu31-j",
    linkedin: "https://www.linkedin.com/in/aishwarya-jayaraman-7a47a422a/",
    email: "mailto:aishwarya.jayaraman@gmail.com",

    assurecare: "assurecare.html",
    triage: "https://github.com/aishu31-j/triage-multi-agent-code-review",
    tour: "https://github.com/aishu31-j/tour-de-france-olap-dashboard",
    train: "https://github.com/aishu31-j/train-ticket-demand-prediction",
    portfolio: "https://github.com/aishu31-j/regularised-portfolio-optimisation",
    pizzahub: "https://github.com/aishu31-j/pizzahub-pricing-optimisation",
    heart: "https://github.com/aishu31-j/cost-sensitive-heart-disease-prediction",
    salary: "https://github.com/aishu31-j/multi-agent-salary-prediction",

    // ASSURECare page (leave empty to hide)
    assurecare_video: "https://www.youtube.com/embed/iP8dMq64luM",   // official highlights video (embed form)
    assurecare_cna: "https://www.melisten.sg/podcast/playlist/our-town-2529511/shaping-future-healthcare-3341031",
    assurecare_news: "https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/press-releases/2026/ai-innovation-challenge",
    assurecare_slides: "",
    assurecare_repo: "https://github.com/aishu31-j/assurecare-suite",                       // paste the ASSURECare GitHub repo link here

    databricks: "https://credentials.databricks.com/1a825eff-ac59-4a09-932a-bf84cfecc6fd#acc.Vo6DiO12",
    nus: "https://credentials.nus.edu.sg/0917cd43-c7c8-4358-ad6d-886863869bb2#acc.OE0SKwWb"
  };

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Bind links ---------- */
  document.querySelectorAll("[data-link]").forEach(function (el) {
    var url = LINKS[el.getAttribute("data-link")];
    if (!url) { el.hidden = true; return; }
    el.setAttribute("href", url);
    if (/^https?:/i.test(url)) {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    }
  });

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) { year.textContent = new Date().getFullYear(); }

  /* ---------- Nav: scrolled state and mobile menu ---------- */
  var nav = document.getElementById("nav");
  var menuBtn = document.getElementById("menuBtn");

  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuBtn.addEventListener("click", function () {
    setMenu(!nav.classList.contains("open"));
  });
  document.querySelectorAll("#navLinks a").forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { setMenu(false); }
  });

  /* ---------- Project carousel (home page only) ---------- */
  var car = document.getElementById("carousel");
  var prev = document.getElementById("carPrev");
  var next = document.getElementById("carNext");

  if (car && prev && next) {
    function step() {
      var card = car.querySelector(".card");
      return card ? card.getBoundingClientRect().width + 18 : 240;
    }
    function updateArrows() {
      prev.disabled = car.scrollLeft < 4;
      next.disabled = car.scrollLeft + car.clientWidth >= car.scrollWidth - 4;
    }
    prev.addEventListener("click", function () {
      car.scrollBy({ left: -step(), behavior: reduceMotion ? "auto" : "smooth" });
    });
    next.addEventListener("click", function () {
      car.scrollBy({ left: step(), behavior: reduceMotion ? "auto" : "smooth" });
    });
    car.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    updateArrows();
  }

  /* ---------- "View all projects" gallery (home page only) ---------- */
  var toggle = document.getElementById("toggleGallery");
  var gallery = document.getElementById("gallery");

  if (toggle && gallery) toggle.addEventListener("click", function () {
    var opening = gallery.hidden;
    gallery.hidden = !opening;
    toggle.setAttribute("aria-expanded", opening ? "true" : "false");
    toggle.innerHTML = opening
      ? 'Show fewer <span aria-hidden="true">↑</span>'
      : 'View all projects <span aria-hidden="true">→</span>';
    if (opening) {
      gallery.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
    }
  });

  /* ---------- Case study page: highlights video, screens, lightbox ---------- */
  var video = document.getElementById("caseVideo");
  var highlights = document.getElementById("highlights");
  if (video && highlights) {
    if (LINKS.assurecare_video) {
      video.innerHTML = '<iframe src="' + LINKS.assurecare_video + '" title="ASSURECare official highlights video" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    } else {
      highlights.hidden = true;
    }
  }

  var shots = document.getElementById("shots");
  var moments = document.getElementById("moments");
  if (shots && moments) {
    window.addEventListener("load", function () {
      if (!shots.querySelector("figure")) { moments.hidden = true; }
    });
    var box = document.getElementById("lightbox");
    var boxImg = box.querySelector("img");
    shots.addEventListener("click", function (e) {
      if (e.target.tagName !== "IMG" || !box.showModal) return;
      boxImg.src = e.target.src;
      boxImg.alt = e.target.alt;
      box.showModal();
    });
    box.addEventListener("click", function () { box.close(); });
  }

  /* ---------- Reveal on scroll ---------- */
  var items = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }
})();