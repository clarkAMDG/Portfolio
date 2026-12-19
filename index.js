const container = document.querySelector(".container");

function renderNavbar({ logo, links }) {
  document.querySelector("#navbar").innerHTML = `
    <nav class="navbar__container" aria-label="Main navigation">
      <a href="${logo.link}" class="navbar__logo">
        <i class="${logo.icon}" aria-hidden="true"></i> ${logo.text}
      </a>
      <ul class="navbar__menu" id="navigation-links">
        ${links.map(({ text, url }) => `
          <li class="navbar__item"><a class="navbar__links" href="${url}">${text}</a></li>
        `).join("")}
      </ul>
      <button type="button" id="mobile-menu" class="navbar__toggle"
        aria-label="Toggle navigation" aria-expanded="false" aria-controls="navigation-links">
        <span class="bar"></span><span class="bar"></span><span class="bar"></span>
      </button>
    </nav>`;

  const toggle = document.querySelector("#mobile-menu");
  const linksMenu = document.querySelector("#navigation-links");
  toggle.addEventListener("click", () => {
    const expanded = linksMenu.classList.toggle("active");
    toggle.classList.toggle("is-active", expanded);
    toggle.setAttribute("aria-expanded", String(expanded));
  });
}

function renderList(items) {
  return items.map(({ title, detail, note, link }) => `
    <div class="news-item">
      <strong>${link
        ? `<a href="${link}" target="_blank" rel="noreferrer">${title}</a>`
        : title}</strong>
      <p>${detail}</p>
      ${note ? `<p>${note}</p>` : ""}
    </div>`).join("");
}

function renderOptionalImage(item, altText) {
  return item.image
    ? `<img class="services__image" src="${item.image}" alt="${item.imageAlt || altText}" loading="lazy" decoding="async" />`
    : "";
}

function renderProjectItem(project) {
  return `
    <a class="project-item" href="index.html?project=${project.id}">
      <h3>${project.title}</h3>
      <p class="details-text">${project.shortDescription}</p>
      <span class="project-link-label">Details <span aria-hidden="true">→</span></span>
    </a>`;
}

function renderHome({ about, experience, projects, highlights, publications }) {
  return `
    <section class="about" id="about">
      <div class="bio">
        <div class="hero-copy">
          <div class="bio-header">
            <h1>${about.name}</h1>
            <h2>${about.title}</h2>
          </div>
          <div class="contact-info">
            <a class="contact-link" href="${about.github}" target="_blank" rel="noreferrer"><i class="fab fa-github" aria-hidden="true"></i> GitHub</a>
            <a class="contact-link" href="${about.linkedin}" target="_blank" rel="noreferrer"><i class="fab fa-linkedin" aria-hidden="true"></i> LinkedIn</a>
            <a class="contact-link" href="mailto:${about.email}"><i class="fas fa-envelope" aria-hidden="true"></i> Email</a>
          </div>
        </div>
      </div>
      <aside class="hero-spotlight" aria-label="Featured publications">
        <div class="spotlight-slide" aria-live="polite">
          <p class="spotlight-meta"></p>
          <h2></h2>
          <a class="spotlight-link"><span class="spotlight-link-label"></span><span aria-hidden="true">↗</span></a>
        </div>
      </aside>
    </section>
    <section class="home-section" id="experience-preview">
      <div class="section-heading">
        <h2>Experience</h2>
        <a class="text-link" href="index.html?page=experience">Full experience <span aria-hidden="true">→</span></a>
      </div>
      <div class="experience-preview">
        ${experience.slice(0, 3).map((job) => `
          <article class="experience-preview-card">
            <p class="experience-date">${job.dates}</p>
            <h3>${job.organization}</h3>
            <p class="experience-title">${job.title}</p>
            <p>${job.details[0]}</p>
          </article>`).join("")}
      </div>
    </section>
    <section class="home-section" id="projects-preview">
      <div class="section-heading">
        <div><p class="eyebrow">Selected work</p><h2>Projects</h2></div>
        <a class="text-link" href="index.html?page=projects">All projects <span aria-hidden="true">→</span></a>
      </div>
      <div class="projects-grid">${projects.slice(0, 3).map(renderProjectItem).join("")}</div>
    </section>
    <section class="credentials-section" id="news">
      <div class="section-heading">
        <h2>Education &amp; credentials</h2>
      </div>
      <div class="credentials-grid">${renderList(highlights)}</div>
    </section>`;
}

function renderSection(title, cards, className = "") {
  return `
    <section class="services ${className}">
      <h1>${title}</h1>
      <div class="services__container">${cards}</div>
    </section>`;
}

function renderExperience({ experience, activities }) {
  return renderSection("Experience", experience.map((job) => `
    <article class="services__card">
      <h2>${job.organization}</h2>
      ${renderOptionalImage(job, job.organization)}
      <p><strong>${job.title}</strong><br />${job.dates}</p>
      ${job.details.map((detail) => `<p>${detail}</p>`).join("")}
    </article>`).join("")) + `
    <section class="extra-content">
      <h2>Leadership & Activities</h2>
      ${renderList(activities)}
    </section>`;
}

function renderProjects(projects) {
  return renderSection("Projects", projects.map((project) => `
    <article class="services__card">
      <h2><a class="project-back-link" href="index.html?project=${project.id}">${project.title}</a></h2>
      ${renderOptionalImage(project, project.title)}
      <p>${project.shortDescription}</p>
    </article>`).join(""));
}

function renderProject(project) {
  const technologies = project.technologies
    .split(/,\s*and\s+|,\s*|\s+and\s+/)
    .filter(Boolean);
  return `
    <section class="project-detail">
      <div class="project-content">
        <h1>${project.title}</h1>
        <p>${project.fullDescription}</p>
        <div class="project-technologies" aria-label="Technologies">
          ${technologies.map((technology) => `<span class="project-tag">${technology}</span>`).join("")}
        </div>
        <div class="project-actions">
          <a class="project-back-link" href="index.html?page=projects">All projects</a>
          ${project.link ? `<a class="project-report-link" href="${project.link}">Open CyberSlayers</a>` : ""}
        </div>
      </div>
    </section>`;
}

function renderReadingList({ recent, favorites }) {
  const renderBooks = (books) => books.map(({ title, author, category, image }) => `
    <article class="book-card">
      <img class="book-cover" src="${image}" alt="Cover of ${title}" loading="lazy" />
      <div>
        <h2>${title}</h2>
        <p>${author}</p>
        <span class="book-category">${category}</span>
      </div>
    </article>`).join("");
  return renderSection("Recent Reads", renderBooks(recent), "reading-list-section")
    + renderSection("Favorites", renderBooks(favorites), "reading-list-section");
}

function setupSpotlightCarousel({ publications }) {
  const spotlight = document.querySelector(".hero-spotlight");
  if (!spotlight) return;

  const items = publications.map(({ title, spotlightTitle, detail, link }) => ({
    meta: detail.split(" · ").slice(1).join(" · "),
    title: spotlightTitle || title,
    href: link || "index.html?page=publications",
    linkLabel: link ? "Read article" : "Publication details",
    external: Boolean(link),
  }));
  if (items.length === 0) return;

  const slide = spotlight.querySelector(".spotlight-slide");
  const meta = spotlight.querySelector(".spotlight-meta");
  const heading = spotlight.querySelector(".spotlight-slide h2");
  const link = spotlight.querySelector(".spotlight-link");
  const linkLabel = spotlight.querySelector(".spotlight-link-label");
  let activeIndex = 0;

  const updateItem = (index) => {
    activeIndex = (index + items.length) % items.length;
    const item = items[activeIndex];
    meta.textContent = item.meta;
    heading.textContent = item.title;
    link.href = item.href;
    linkLabel.textContent = item.linkLabel;
    if (item.external) {
      link.target = "_blank";
      link.rel = "noreferrer";
    } else {
      link.removeAttribute("target");
      link.removeAttribute("rel");
    }
  };

  const flipTo = (index) => {
    slide.classList.remove("is-visible");
    window.setTimeout(() => {
      updateItem(index);
      window.requestAnimationFrame(() => slide.classList.add("is-visible"));
    }, 450);
  };

  updateItem(activeIndex);
  window.requestAnimationFrame(() => slide.classList.add("is-visible"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reducedMotion && items.length > 1) {
    window.setInterval(() => flipTo(activeIndex + 1), 20000);
  }
}

async function loadPortfolio() {
  try {
    const response = await fetch("data.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    renderNavbar(data.navbar);

    const params = new URLSearchParams(window.location.search);
    const project = data.projects.find(({ id }) => id === params.get("project"));
    const page = params.get("page");
    const pages = {
      experience: () => renderExperience(data),
      projects: () => renderProjects(data.projects),
      publications: () => `<section class="extra-content"><h1>Publications</h1>${renderList(data.publications)}</section>`,
      "reading-list": () => renderReadingList(data.readingList),
    };

    if (project) {
      container.innerHTML = renderProject(project);
    } else {
      container.innerHTML = Object.hasOwn(pages, page) ? pages[page]() : renderHome(data);
      if (!Object.hasOwn(pages, page)) setupSpotlightCarousel(data);
    }
    if (window.location.hash === "#about" || window.location.hash === "#news") {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    }
  } catch (error) {
    console.error("Error loading portfolio", error);
    container.textContent = "The portfolio could not load. Please refresh the page.";
  }
}

loadPortfolio();
