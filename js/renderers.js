/**
 * Semua fungsi render memakai createElement + textContent (bukan innerHTML)
 * agar konten dinamis dari JSON aman dari risiko XSS saat nanti diganti input API.
 */
function createEl(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined && text !== null) element.textContent = text;
  return element;
}

export function renderProfile(profile) {
  const initialsEl = document.getElementById("brand-initials");
  const brandNameEl = document.getElementById("brand-name");
  const heroNameEl = document.getElementById("hero-name");
  const heroRoleEl = document.getElementById("hero-role");
  const heroTaglineEl = document.getElementById("hero-tagline");
  const statusTextEl = document.getElementById("availability-text");
  const avatarEl = document.getElementById("hero-avatar");
  const cvBtnEl = document.getElementById("cv-link");
  const highlightsContainer = document.getElementById("hero-highlights");
  const aboutContainer = document.getElementById("about-paragraphs");
  const profileJsonPreview = document.getElementById("profile-json-preview");
  const contactListEl = document.getElementById("contact-links");
  const footerNameEl = document.getElementById("footer-name");

  if (initialsEl) initialsEl.textContent = profile.initials || "SB";
  if (brandNameEl) brandNameEl.textContent = profile.name;
  if (heroNameEl) heroNameEl.textContent = profile.name;
  if (heroRoleEl) heroRoleEl.textContent = profile.role;
  if (heroTaglineEl) heroTaglineEl.textContent = profile.tagline;
  if (statusTextEl) statusTextEl.textContent = profile.availability;
  if (footerNameEl) footerNameEl.textContent = profile.name;

  if (avatarEl && profile.avatar) {
    avatarEl.src = profile.avatar;
    avatarEl.alt = `Avatar ${profile.name}`;
  }

  if (cvBtnEl && profile.cvPath) {
    cvBtnEl.href = profile.cvPath;
  }

  if (highlightsContainer) {
    highlightsContainer.replaceChildren();
    (profile.highlights || []).forEach((item) => {
      const card = createEl("div", "highlight-card");
      card.append(
        createEl("div", "highlight-value", item.value),
        createEl("div", "highlight-label", item.label)
      );
      highlightsContainer.appendChild(card);
    });
  }

  if (aboutContainer) {
    aboutContainer.replaceChildren();
    (profile.bio || []).forEach((paragraph) => {
      aboutContainer.appendChild(createEl("p", "", paragraph));
    });
  }

  if (profileJsonPreview) {
    const previewSnippet = {
      name: profile.name,
      role: profile.role,
      location: profile.location,
      source: "data/profile.json",
    };
    profileJsonPreview.textContent = JSON.stringify(previewSnippet, null, 2);
  }

  if (contactListEl && profile.contact) {
    contactListEl.replaceChildren();
    const entries = [
      { label: "Email", value: profile.contact.email, href: `mailto:${profile.contact.email}` },
      { label: "GitHub", value: "Lihat Profil GitHub", href: profile.contact.github },
      { label: "LinkedIn", value: "Lihat Profil LinkedIn", href: profile.contact.linkedin },
      { label: "Instagram", value: "Lihat Instagram", href: profile.contact.instagram },
    ];

    entries.forEach((entry) => {
      if (!entry.href) return;
      const li = document.createElement("li");
      const link = createEl("a", "contact-link");
      link.href = entry.href;
      if (entry.href.startsWith("http")) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      link.append(
        createEl("span", "", entry.label),
        createEl("span", "", entry.value)
      );
      li.appendChild(link);
      contactListEl.appendChild(li);
    });
  }
}

export function renderProjects(projects, onOpenDetail) {
  const container = document.getElementById("projects-grid");
  if (!container) return;
  container.replaceChildren();

  if (projects.length === 0) {
    container.appendChild(
      createEl("p", "section-desc", "Belum ada proyek pada kategori ini.")
    );
    return;
  }

  projects.forEach((project) => {
    const card = createEl("article", "project-card");

    const img = createEl("img", "project-thumb");
    img.src = project.image;
    img.alt = `Ilustrasi proyek ${project.title}`;
    img.loading = "lazy";

    const body = createEl("div", "project-body");
    const meta = createEl("div", "project-meta");
    meta.append(
      createEl("span", "", project.category),
      createEl("span", "", project.year)
    );

    const title = createEl("h3", "project-title", project.title);
    const summary = createEl("p", "project-summary", project.summary);

    const tags = createEl("ul", "tag-list");
    (project.tech || []).forEach((techName) => {
      tags.appendChild(createEl("li", "tag", techName));
    });

    const actions = createEl("div", "project-actions");
    const detailBtn = createEl("button", "btn btn-primary btn-sm", "Lihat Detail");
    detailBtn.type = "button";
    detailBtn.addEventListener("click", () => onOpenDetail(project));

    const repoLink = createEl("a", "btn btn-secondary btn-sm", "Kode");
    repoLink.href = project.repoUrl || "#";
    if (repoLink.href.startsWith("http")) {
      repoLink.target = "_blank";
      repoLink.rel = "noopener noreferrer";
    }

    actions.append(detailBtn, repoLink);
    body.append(meta, title, summary, tags, actions);
    card.append(img, body);
    container.appendChild(card);
  });
}

export function renderSkills(categories) {
  const container = document.getElementById("skills-grid");
  if (!container) return;
  container.replaceChildren();

  categories.forEach((category) => {
    const group = createEl("article", "skill-group");
    group.append(
      createEl("h3", "skill-group-title", category.title),
      createEl("p", "skill-group-desc", category.description)
    );

    const list = createEl("ul", "skill-list");
    (category.items || []).forEach((item) => {
      const li = createEl("li", "skill-item");
      const top = createEl("div", "skill-item-top");
      top.append(
        createEl("span", "skill-name", item.name),
        createEl("span", "skill-level", item.level)
      );
      li.append(top, createEl("p", "skill-note", item.note));
      list.appendChild(li);
    });

    group.appendChild(list);
    container.appendChild(group);
  });
}

export function renderTimeline(entries) {
  const container = document.getElementById("timeline-list");
  if (!container) return;
  container.replaceChildren();

  entries.forEach((entry) => {
    const article = createEl("article", "timeline-item");
    const top = createEl("div", "timeline-top");
    top.append(
      createEl("span", "timeline-period", entry.period),
      createEl("span", "timeline-type", entry.type)
    );

    const tags = createEl("ul", "tag-list");
    (entry.tags || []).forEach((tagText) => {
      tags.appendChild(createEl("li", "tag", tagText));
    });

    article.append(
      top,
      createEl("h3", "timeline-title", entry.title),
      createEl("p", "timeline-org", entry.organization),
      createEl("p", "timeline-desc", entry.description),
      tags
    );
    container.appendChild(article);
  });
}

export function populateProjectModal(project) {
  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-category").textContent = `${project.category} · ${project.year}`;
  document.getElementById("modal-description").textContent = project.description;

  const img = document.getElementById("modal-image");
  img.src = project.image;
  img.alt = `Pratinjau ${project.title}`;

  const highlightsEl = document.getElementById("modal-highlights");
  highlightsEl.replaceChildren();
  (project.highlights || []).forEach((point) => {
    highlightsEl.appendChild(createEl("li", "", point));
  });

  const tagsEl = document.getElementById("modal-tags");
  tagsEl.replaceChildren();
  (project.tech || []).forEach((techName) => {
    tagsEl.appendChild(createEl("li", "tag", techName));
  });

  const repoLink = document.getElementById("modal-repo-link");
  repoLink.href = project.repoUrl || "#";
}
