const sitePages = [
  { label: "Home", href: "index.html", file: "index.html" },
  { label: "About", href: "about.html", file: "about.html" },
  { label: "Works", href: "work.html", file: "work.html" },
  { label: "Contact", href: "contact.html", file: "contact.html" },
  { label: "Blog", href: "blog.html", file: "blog.html" }
];

const headerMount = document.querySelector("[data-site-header]");
const footerMount = document.querySelector("[data-site-footer]");

if (headerMount) {
  const pageFile = window.location.pathname.split("/").pop() || "index.html";
  const pageLinks = sitePages.map(page => {
    const active = page.file === pageFile ? " active" : "";
    return `<a class="nav-link${active}" href="${page.href}"${active ? ' aria-current="page"' : ""}>${page.label.toUpperCase()}</a>`;
  }).join("");
  const menuLinks = sitePages.map(page => `<a href="${page.href}">${page.label}</a>`).join("");

  headerMount.innerHTML = `
    <header class="site-header">
      <nav class="nav" aria-label="Main navigation">${pageLinks}</nav>
    </header>
    <button class="menu-button" type="button" aria-label="Open menu" aria-controls="site-menu" aria-expanded="false">
      <span></span><span></span>
    </button>
    <div class="menu-overlay" id="site-menu" aria-hidden="true">
      <nav class="menu-panel" aria-label="Menu">${menuLinks}</nav>
    </div>`;
}

if (footerMount) {
  footerMount.innerHTML = `
    <footer>
      <div class="footer-main">
        <div class="newsletter">
          <h2>Stay in the loop.</h2>
          <p>Get the latest news, insights directly to your inbox.</p>
          <form>
            <label class="visually-hidden" for="newsletter-email">Email address</label>
            <input id="newsletter-email" name="email" type="email" autocomplete="email" placeholder="name@email.com" required>
            <button type="submit">SUBSCRIBE</button>
          </form>
          <p class="newsletter-status" role="status" aria-live="polite"></p>
        </div>
        <nav class="footer-links" aria-label="Footer navigation">
          <div>${sitePages.map(page => `<a href="${page.href}">${page.label}</a>`).join("")}</div>
          <div>
            <a href="https://instagram.com/lunisdesign">Instagram</a>
            <a href="https://linkedin.com/company/lunisdesign">LinkedIn</a>
            <a href="https://x.com/lunisdesign">X (Twitter)</a>
            <a href="https://dribbble.com/lunisdesign">Dribbble</a>
          </div>
        </nav>
        <div class="footer-contact">
          <a href="tel:2125550198">+1 (212) 555-0198</a>
          <a href="mailto:hello@aldena.studio">hello@aldena.studio</a>
        </div>
      </div>
      <div class="footer-bottom">
        <a href="https://lunisdesign.com">Designed by Lunis. All rights reserved.</a>
        <span>Aldena Studio</span>
      </div>
      <div class="footer-wordmark" aria-hidden="true">Aldena Studio</div>
    </footer>`;
}

const menuButton = document.querySelector(".menu-button");
const menuOverlay = document.querySelector(".menu-overlay");

function setMenuOpen(isOpen) {
  if (!menuButton || !menuOverlay) return;
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  menuOverlay.setAttribute("aria-hidden", String(!isOpen));
  menuOverlay.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
}

if (menuButton && menuOverlay) {
  menuButton.addEventListener("click", () => {
    setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
  });
  menuOverlay.addEventListener("click", event => {
    if (event.target === menuOverlay || event.target.closest("a")) setMenuOpen(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") setMenuOpen(false);
  });
}

const heroServices = [
  {
    title: "Brand Identity",
    description: "We believe a brand identity is a body of work, not just a logo."
  },
  {
    title: "Visual Design",
    description: "We turn your identity into clear, considered experiences across every touchpoint."
  },
  {
    title: "Content & Voice",
    description: "We help your brand find the words and stories that feel unmistakably yours."
  },
  {
    title: "Brand Refresh",
    description: "A thoughtful evolution for brands ready to move into their next chapter."
  }
];

let heroIndex = 0;
const heroTitle = document.querySelector(".hero-service-copy h3");
const heroDescription = document.querySelector(".hero-service-copy p");
const heroCount = document.querySelector(".service-count");

function updateHeroService(delta) {
  if (!heroTitle || !heroDescription || !heroCount) return;
  heroIndex = (heroIndex + delta + heroServices.length) % heroServices.length;
  const service = heroServices[heroIndex];
  heroTitle.textContent = service.title;
  heroDescription.textContent = service.description;
  heroCount.textContent = `${String(heroIndex + 1).padStart(2, "0")}/${String(heroServices.length).padStart(2, "0")}`;
}

const heroNext = document.querySelector(".hero-services .next");
const heroPrev = document.querySelector(".hero-services .prev");
if (heroNext) heroNext.addEventListener("click", () => updateHeroService(1));
if (heroPrev) heroPrev.addEventListener("click", () => updateHeroService(-1));

const serviceCards = [...document.querySelectorAll(".service-card")];
const serviceNumber = document.querySelector("#serviceNumber");
let serviceIndex = 0;

function updateServiceCards(delta) {
  if (!serviceCards.length || !serviceNumber) return;
  serviceIndex = (serviceIndex + delta + serviceCards.length) % serviceCards.length;
  serviceCards.forEach((card, index) => {
    card.classList.toggle("active", index === serviceIndex);
    card.classList.toggle("is-before", index === (serviceIndex - 1 + serviceCards.length) % serviceCards.length);
    card.classList.toggle("is-after", index === (serviceIndex + 1) % serviceCards.length);
    card.setAttribute("aria-hidden", String(index !== serviceIndex));
  });
  serviceNumber.textContent = `Service ${String(serviceIndex + 1).padStart(2, "0")}`;
}

if (serviceCards.length && serviceNumber) {
  serviceCards.forEach((card, index) => card.setAttribute("aria-hidden", String(index !== serviceIndex)));
  const next = document.querySelector(".service-next");
  const previous = document.querySelector(".service-prev");
  if (next) next.addEventListener("click", () => updateServiceCards(1));
  if (previous) previous.addEventListener("click", () => updateServiceCards(-1));
  updateServiceCards(0);
}

const testimonialTrack = document.querySelector(".testimonial-track");
const testimonials = testimonialTrack ? [...testimonialTrack.querySelectorAll("article")] : [];
const testimonialCount = document.querySelector(".testimonial-count");
let testimonialIndex = 0;

function updateTestimonial(delta) {
  if (!testimonialTrack || !testimonials.length || !testimonialCount) return;
  testimonialIndex = (testimonialIndex + delta + testimonials.length) % testimonials.length;
  testimonialTrack.style.transform = `translateX(-${testimonialIndex * (100 / testimonials.length)}%)`;
  testimonialCount.textContent = `${String(testimonialIndex + 1).padStart(2, "0")} / ${String(testimonials.length).padStart(2, "0")}`;
}

const testimonialNext = document.querySelector(".testimonial-next");
const testimonialPrev = document.querySelector(".testimonial-prev");
if (testimonialNext) testimonialNext.addEventListener("click", () => updateTestimonial(1));
if (testimonialPrev) testimonialPrev.addEventListener("click", () => updateTestimonial(-1));
let testimonialPointerStart = null;
if (testimonialTrack) {
  testimonialTrack.addEventListener("pointerdown", event => {
    testimonialPointerStart = event.clientX;
  });
  testimonialTrack.addEventListener("pointerup", event => {
    if (testimonialPointerStart === null) return;
    const distance = event.clientX - testimonialPointerStart;
    testimonialPointerStart = null;
    if (Math.abs(distance) < 45) return;
    updateTestimonial(distance > 0 ? -1 : 1);
  });
  testimonialTrack.addEventListener("pointercancel", () => {
    testimonialPointerStart = null;
  });
}

document.querySelectorAll(".faq-list details").forEach(detail => {
  detail.addEventListener("toggle", () => {
    if (!detail.open) return;
    document.querySelectorAll(".faq-list details").forEach(other => {
      if (other !== detail) other.open = false;
    });
  });
});

document.querySelectorAll(".newsletter form").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const status = form.parentElement.querySelector(".newsletter-status");
    if (status) status.textContent = "This demo has no mailing list service connected yet.";
  });
});

const projectForm = document.querySelector(".project-form");
if (projectForm) {
  projectForm.addEventListener("submit", event => {
    event.preventDefault();
    const status = projectForm.querySelector(".form-status");
    if (status) status.textContent = "This demo form does not send messages. Please email hello@aldena.studio.";
  });
}

const journalSearch = document.querySelector("[data-journal-search]");
const journalCategory = document.querySelector("[data-journal-category]");
const journalEntries = [...document.querySelectorAll(".journal-entry")];
const journalCount = document.querySelector("[data-journal-count]");
const journalEmpty = document.querySelector("[data-journal-empty]");

function filterJournalEntries() {
  const query = journalSearch ? journalSearch.value.trim().toLowerCase() : "";
  const category = journalCategory ? journalCategory.value : "all";
  let visibleCount = 0;

  journalEntries.forEach(entry => {
    const matchesQuery = !query || entry.textContent.toLowerCase().includes(query);
    const matchesCategory = category === "all" || entry.dataset.category === category;
    const isVisible = matchesQuery && matchesCategory;
    entry.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  if (journalCount) journalCount.textContent = `(${String(visibleCount).padStart(2, "0")})`;
  if (journalEmpty) journalEmpty.hidden = visibleCount > 0;
}

if (journalSearch) journalSearch.addEventListener("input", filterJournalEntries);
if (journalCategory) journalCategory.addEventListener("change", filterJournalEntries);
if (journalEntries.length) filterJournalEntries();

const workSearch = document.querySelector("[data-work-search]");
const workCategory = document.querySelector("[data-work-category]");
const workItems = [...document.querySelectorAll("[data-work-item]")];
const workCount = document.querySelector("[data-work-count]");
const workEmpty = document.querySelector("[data-work-empty]");

function filterWorkItems() {
  const query = workSearch ? workSearch.value.trim().toLowerCase() : "";
  const category = workCategory ? workCategory.value : "all";
  let visibleCount = 0;

  workItems.forEach(item => {
    const searchableText = `${item.dataset.search || ""} ${item.textContent}`.toLowerCase();
    const matchesQuery = !query || searchableText.includes(query);
    const matchesCategory = category === "all" || item.dataset.category === category;
    const isVisible = matchesQuery && matchesCategory;
    item.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  if (workCount) workCount.textContent = `(${String(visibleCount).padStart(2, "0")})`;
  if (workEmpty) workEmpty.hidden = visibleCount > 0;
}

if (workSearch) workSearch.addEventListener("input", filterWorkItems);
if (workCategory) workCategory.addEventListener("change", filterWorkItems);
if (workItems.length) filterWorkItems();

if ("IntersectionObserver" in window) {
  const revealTargets = document.querySelectorAll("main > section:not(.hero), .team-card, .journal-entry, .work-feature, .project");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(target => {
    target.classList.add("reveal-ready");
    revealObserver.observe(target);
  });
}

const eraseTitle = document.querySelector("[data-erase-title]");
if (eraseTitle) {
  eraseTitle.querySelectorAll("span").forEach(word => {
    const letters = Array.from(word.textContent || "");
    word.textContent = "";
    letters.forEach(letter => {
      const span = document.createElement("span");
      span.className = "hero-letter";
      span.dataset.eraseLetter = "";
      if (letter === " ") span.classList.add("hero-letter--space");
      span.textContent = letter;
      word.appendChild(span);
    });
  });

  const letters = [...eraseTitle.querySelectorAll("[data-erase-letter]")];
  eraseTitle.addEventListener("pointermove", event => {
    letters.forEach(letter => {
      const box = letter.getBoundingClientRect();
      const distance = Math.hypot(event.clientX - (box.left + box.width / 2), event.clientY - (box.top + box.height / 2));
      const intensity = Math.max(0, 1 - distance / 95);
      letter.style.opacity = String(1 - intensity * 0.9);
      letter.style.filter = `blur(${intensity * 4}px)`;
      letter.style.transform = `translateY(${intensity * -5}px)`;
    });
  });
  eraseTitle.addEventListener("pointerleave", () => {
    letters.forEach(letter => {
      letter.style.opacity = "";
      letter.style.filter = "";
      letter.style.transform = "";
    });
  });
}

const hero = document.querySelector(".hero");
const heroPortrait = document.querySelector(".hero-portrait");
if (hero && heroPortrait) {
  hero.addEventListener("pointermove", event => {
    const bounds = hero.getBoundingClientRect();
    const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroPortrait.style.transform = `translate3d(${offsetX * -12}px, ${offsetY * -10}px, 0) scale(1.025)`;
  });
  hero.addEventListener("pointerleave", () => {
    heroPortrait.style.transform = "";
  });
}
