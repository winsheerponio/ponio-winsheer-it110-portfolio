"use strict";

const elements = {
  main: document.querySelector("#main"),
  loading: document.querySelector("[data-loading]"),
  error: document.querySelector("[data-load-error]"),
  errorMessage: document.querySelector("[data-error-message]"),
  retry: document.querySelector("[data-retry]"),
  pageContent: document.querySelector("[data-page-content]"),
  footer: document.querySelector("[data-site-footer]"),
  brandMark: document.querySelector("[data-brand-mark]"),
  brandName: document.querySelector("[data-brand-name]"),
  heroName: document.querySelector("[data-hero-name]"),
  studentStatus: document.querySelector("[data-student-status]"),
  heroRole: document.querySelector("[data-hero-role]"),
  heroTagline: document.querySelector("[data-hero-tagline]"),
  heroCta: document.querySelector("[data-hero-cta]"),
  profileImage: document.querySelector("[data-profile-image]"),
  photoCaption: document.querySelector("[data-photo-caption]"),
  aboutImages: document.querySelector("[data-about-images]"),
  aboutCopy: document.querySelector("[data-about-copy]"),
  skillsGrid: document.querySelector("[data-skills-grid]"),
  projectFilters: document.querySelector("[data-project-filters]"),
  projectSearch: document.querySelector("[data-project-search]"),
  projectCount: document.querySelector("[data-project-count]"),
  projectGrid: document.querySelector("[data-project-grid]"),
  educationList: document.querySelector("[data-education-list]"),
  email: document.querySelector("[data-email]"),
  socialLinks: document.querySelector("[data-social-links]"),
  resourceLinks: document.querySelector("[data-resource-links]"),
  footerIdentity: document.querySelector("[data-footer-identity]"),
  copyright: document.querySelector("[data-copyright]"),
  menuToggle: document.querySelector(".menu-toggle"),
  navigation: document.querySelector("#primary-navigation"),
  themeToggle: document.querySelector(".theme-toggle"),
  themeLabel: document.querySelector("[data-theme-label]")
};

let projectCards = [];
let currentProjectCategory = "all";

function createElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) {
    element.className = className;
  }
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}

function requireArray(value, name) {
  if (!Array.isArray(value)) {
    throw new TypeError(`The portfolio data field "${name}" must be an array.`);
  }
  return value;
}

function validatePortfolio(portfolio) {
  if (!portfolio || typeof portfolio !== "object") {
    throw new TypeError("The portfolio JSON must contain an object.");
  }

  if (!portfolio.personalInfo || typeof portfolio.personalInfo !== "object") {
    throw new TypeError('The portfolio JSON needs a "personalInfo" object.');
  }

  for (const field of ["name", "role", "tagline", "image"]) {
    if (typeof portfolio.personalInfo[field] !== "string") {
      throw new TypeError(`The personalInfo field "${field}" must be a string.`);
    }
  }

  requireArray(portfolio.personalInfo.about, "personalInfo.about");
  requireArray(portfolio.personalInfo.aboutImages, "personalInfo.aboutImages");
  for (const image of portfolio.personalInfo.aboutImages) {
    for (const field of ["src", "alt", "caption"]) {
      if (typeof image[field] !== "string") {
        throw new TypeError(`Each about image needs a string "${field}" field.`);
      }
    }
  }
  requireArray(portfolio.socialLinks, "socialLinks");
  requireArray(portfolio.resources, "resources");
  requireArray(portfolio.skills, "skills");
  requireArray(portfolio.projects, "projects");
  requireArray(portfolio.education, "education");
  if (!portfolio.contact || typeof portfolio.contact.email !== "string") {
    throw new TypeError('The portfolio JSON needs a "contact.email" string.');
  }

  for (const project of portfolio.projects) {
    for (const field of [
      "title",
      "category",
      "description",
      "image",
      "imageAlt",
      "link"
    ]) {
      if (typeof project[field] !== "string") {
        throw new TypeError(`Each project needs a string "${field}" field.`);
      }
    }
    requireArray(project.technologies, `projects.${project.title}.technologies`);
  }
}

function safeHref(value) {
  if (typeof value !== "string" || value.trim() === "") {
    return null;
  }

  const href = value.trim();
  if (
    /^(https?:\/\/|mailto:|tel:|#|\.{1,2}\/)/i.test(href) &&
    !/[\u0000-\u001f]/.test(href)
  ) {
    return href;
  }
  return null;
}

function setImage(imageElement, src, alt) {
  const href = safeHref(src);
  if (!href) {
    throw new TypeError(`The image path "${src}" is not a supported relative or web URL.`);
  }
  imageElement.src = href;
  imageElement.alt = typeof alt === "string" ? alt : "";
}

function initialsFor(name) {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
}

function renderAbout(personalInfo) {
  elements.aboutCopy.replaceChildren();
  for (const paragraphText of personalInfo.about) {
    elements.aboutCopy.append(createElement("p", "", paragraphText));
  }

  elements.aboutImages.replaceChildren();
  for (const photo of personalInfo.aboutImages) {
    const figure = createElement("figure", "about-photo");
    const image = createElement("img");
    image.loading = "lazy";
    setImage(image, photo.src, photo.alt);
    figure.append(image, createElement("figcaption", "", photo.caption));
    elements.aboutImages.append(figure);
  }
}

function renderSkills(skills) {
  elements.skillsGrid.replaceChildren();

  for (const skill of skills) {
    const card = createElement("article", "skill-card");
    card.append(createElement("h3", "", skill.category));
    if (skill.intro) {
      card.append(createElement("p", "", skill.intro));
    }

    const items = createElement("ul", "skill-items");
    for (const item of requireArray(skill.items, `skills.${skill.category}.items`)) {
      items.append(createElement("li", "", item));
    }

    card.append(items);
    elements.skillsGrid.append(card);
  }
}

function renderProjectCard(project) {
  const card = createElement("article", "project-card");
  const image = createElement("img", "project-image");
  image.loading = "lazy";
  setImage(image, project.image, project.imageAlt);

  const content = createElement("div", "project-card-content");
  content.append(createElement("p", "project-category", project.category));
  content.append(createElement("h3", "", project.title));
  content.append(createElement("p", "project-description", project.description));

  const technologies = createElement("ul", "technology-list");
  for (const technology of project.technologies) {
    technologies.append(createElement("li", "", technology));
  }
  content.append(technologies);

  const href = safeHref(project.link);
  if (href) {
    const link = createElement(
      "a",
      "project-link",
      project.linkLabel || "View project"
    );
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.append(createElement("span", "", "↗"));
    card.append(image, content);
    content.append(link);
  } else {
    content.append(createElement("span", "project-link", "Project link not provided"));
    card.append(image, content);
  }

  card.dataset.category = project.category.toLowerCase();
  card.dataset.searchText = [
    project.title,
    project.category,
    project.description,
    ...project.technologies
  ]
    .join(" ")
    .toLowerCase();
  return card;
}

function renderProjectFilters(projects) {
  elements.projectFilters.replaceChildren();
  const categories = [
    ...new Set(projects.map((project) => project.category).filter(Boolean))
  ];

  const filters = [
    { label: "All", value: "all" },
    ...categories.map((category) => ({
      label: category,
      value: category.toLowerCase()
    }))
  ];

  for (const filter of filters) {
    const button = createElement("button", "filter-button", filter.label);
    button.type = "button";
    button.dataset.category = filter.value;
    button.setAttribute("aria-pressed", String(filter.value === "all"));
    elements.projectFilters.append(button);
  }
}

function updateProjectResults() {
  const query = elements.projectSearch.value.trim().toLowerCase();
  let visibleCount = 0;

  for (const card of projectCards) {
    const matchesCategory =
      currentProjectCategory === "all" ||
      card.dataset.category === currentProjectCategory;
    const matchesQuery = card.dataset.searchText.includes(query);
    const isVisible = matchesCategory && matchesQuery;
    card.hidden = !isVisible;
    if (isVisible) {
      visibleCount += 1;
    }
  }

  elements.projectCount.textContent = `${visibleCount} ${
    visibleCount === 1 ? "project" : "projects"
  } shown`;

  const emptyState = elements.projectGrid.querySelector(".empty-results");
  if (visibleCount === 0 && !emptyState) {
    elements.projectGrid.append(
      createElement(
        "p",
        "empty-results",
        "No projects match that search. Try another word or category."
      )
    );
  } else if (visibleCount > 0 && emptyState) {
    emptyState.remove();
  }
}

function renderProjects(projects) {
  elements.projectGrid.replaceChildren();
  projectCards = projects.map(renderProjectCard);
  elements.projectGrid.append(...projectCards);
  renderProjectFilters(projects);
  currentProjectCategory = "all";
  elements.projectSearch.value = "";
  updateProjectResults();
}

function renderEducation(education) {
  elements.educationList.replaceChildren();

  for (const record of education) {
    const article = createElement("article", "education-card");
    article.append(createElement("p", "education-dates", record.dates));

    const details = createElement("div", "education-details");
    details.append(createElement("h3", "", record.institution));
    details.append(createElement("p", "education-program", record.program));
    details.append(
      createElement("p", "education-description", record.description)
    );

    article.append(details);
    elements.educationList.append(article);
  }
}

function renderSocialLinks(links) {
  elements.socialLinks.replaceChildren();

  for (const social of links) {
    const item = createElement("li");
    const href = safeHref(social.url);
    if (!href) {
      throw new TypeError(`The social link "${social.label}" has an invalid URL.`);
    }

    const anchor = createElement("a");
    anchor.href = href;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.append(createElement("span", "", social.label));
    if (social.description) {
      anchor.append(createElement("span", "social-description", social.description));
    }

    item.append(anchor);
    elements.socialLinks.append(item);
  }
}

function renderResources(resources) {
  elements.resourceLinks.replaceChildren();

  for (const resource of resources) {
    const href = safeHref(resource.url);
    if (!href || typeof resource.label !== "string") {
      throw new TypeError("Each project resource needs a label and valid URL.");
    }

    const item = createElement("li");
    const anchor = createElement("a", "resource-link");
    anchor.href = href;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.append(createElement("span", "resource-label", resource.label));
    if (resource.description) {
      anchor.append(
        createElement("span", "resource-description", resource.description)
      );
    }
    anchor.append(createElement("span", "resource-arrow", "↗"));
    item.append(anchor);
    elements.resourceLinks.append(item);
  }
}

function renderPortfolio(portfolio) {
  const { personalInfo } = portfolio;
  const ctaHref = safeHref(personalInfo.cta?.href || "#projects");

  document.title = `${personalInfo.name} | Personal Portfolio`;
  elements.brandMark.textContent = initialsFor(personalInfo.name);
  elements.brandName.textContent = personalInfo.name;
  elements.heroName.textContent = personalInfo.name;
  elements.studentStatus.textContent = personalInfo.status || "";
  elements.heroRole.textContent = personalInfo.role;
  elements.heroTagline.textContent = personalInfo.tagline;
  elements.heroCta.href = ctaHref || "#projects";
  elements.heroCta.textContent = personalInfo.cta?.label || "Explore my work";
  elements.heroCta.append(createElement("span", "", "↗"));
  elements.photoCaption.textContent = personalInfo.role;

  setImage(
    elements.profileImage,
    personalInfo.image,
    personalInfo.imageAlt
  );
  renderAbout(personalInfo);
  renderSkills(portfolio.skills);
  renderProjects(portfolio.projects);
  renderEducation(portfolio.education);
  renderSocialLinks(portfolio.socialLinks);
  renderResources(portfolio.resources);

  const email = portfolio.contact.email;
  const emailHref = safeHref(`mailto:${email}`);
  if (!emailHref) {
    throw new TypeError("The portfolio contact email is invalid.");
  }
  elements.email.href = emailHref;
  elements.email.textContent = email;

  const siteIdentity = portfolio.footer?.siteIdentity || personalInfo.name;
  elements.footerIdentity.textContent = siteIdentity;
  elements.copyright.textContent = `© ${new Date().getFullYear()} ${siteIdentity}. ${
    portfolio.footer?.copyrightText || "All rights reserved."
  }`;

  elements.loading.hidden = true;
  elements.error.hidden = true;
  elements.pageContent.hidden = false;
  elements.footer.hidden = false;
  elements.main.setAttribute("aria-busy", "false");
}

function setTheme(theme, persist = true) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  elements.themeToggle.setAttribute("aria-pressed", String(isDark));
  elements.themeLabel.textContent = isDark ? "Light mode" : "Dark mode";
  elements.themeToggle.setAttribute(
    "aria-label",
    `Switch to ${isDark ? "light" : "dark"} theme`
  );

  if (persist) {
    try {
      window.localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    } catch (error) {
      console.warn("The theme preference could not be saved.", error);
    }
  }
}

function initializeTheme() {
  let savedTheme = null;
  try {
    savedTheme = window.localStorage.getItem("portfolio-theme");
  } catch (error) {
    console.warn("The saved theme preference could not be read.", error);
  }

  const systemPrefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(savedTheme || (systemPrefersDark ? "dark" : "light"), false);
}

function initializeInteractions() {
  initializeTheme();
  elements.themeToggle.addEventListener("click", () => {
    const nextTheme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  });

  elements.menuToggle.addEventListener("click", () => {
    const isOpen = elements.navigation.dataset.open === "true";
    elements.navigation.dataset.open = String(!isOpen);
    elements.menuToggle.setAttribute("aria-expanded", String(!isOpen));
    elements.menuToggle.querySelector(".menu-toggle-label").textContent = isOpen
      ? "Menu"
      : "Close";
  });

  elements.navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      elements.navigation.dataset.open = "false";
      elements.menuToggle.setAttribute("aria-expanded", "false");
      elements.menuToggle.querySelector(".menu-toggle-label").textContent =
        "Menu";
    }
  });

  elements.projectFilters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-category]");
    if (!button) {
      return;
    }

    currentProjectCategory = button.dataset.category;
    for (const filterButton of elements.projectFilters.querySelectorAll(
      "button[data-category]"
    )) {
      filterButton.setAttribute(
        "aria-pressed",
        String(filterButton === button)
      );
    }
    updateProjectResults();
  });

  elements.projectSearch.addEventListener("input", updateProjectResults);

  const backToTop = document.querySelector(".back-to-top");
  backToTop.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio);
        if (visibleSections.length === 0) {
          return;
        }

        const currentId = visibleSections[0].target.id;
        for (const link of document.querySelectorAll(".nav-list a")) {
          if (link.hash === `#${currentId}`) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.2, 0.5, 0.8] }
    );

    for (const section of document.querySelectorAll(".page-content section[id]")) {
      sectionObserver.observe(section);
    }
  }
}

async function loadPortfolio() {
  elements.loading.hidden = false;
  elements.error.hidden = true;
  elements.pageContent.hidden = true;
  elements.footer.hidden = true;
  elements.main.setAttribute("aria-busy", "true");

  try {
    const response = await fetch("./data/portfolio.json");
    if (!response.ok) {
      throw new Error(
        `Could not load portfolio.json (HTTP ${response.status}).`
      );
    }

    const portfolio = await response.json();
    validatePortfolio(portfolio);
    renderPortfolio(portfolio);
  } catch (error) {
    console.error("Portfolio loading failed.", error);
    elements.loading.hidden = true;
    elements.error.hidden = false;
    elements.errorMessage.textContent =
      "The portfolio data could not be loaded. Check data/portfolio.json and try again.";
    elements.main.setAttribute("aria-busy", "false");
  }
}

initializeInteractions();
elements.retry.addEventListener("click", loadPortfolio);
loadPortfolio();
