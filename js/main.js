import { loadPortfolioData } from "./data-loader.js";
import {
  renderProfile,
  renderProjects,
  renderSkills,
  renderTimeline,
  populateProjectModal,
} from "./renderers.js";

const THEME_STORAGE_KEY = "subhan-portfolio-theme";

function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const iconEl = document.getElementById("theme-icon");
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "dark";

  const applyTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    if (iconEl) iconEl.textContent = theme === "dark" ? "☀" : "☾";
    if (toggleBtn) {
      toggleBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "Ganti ke mode terang" : "Ganti ke mode gelap"
      );
    }
  };

  applyTheme(savedTheme);

  toggleBtn?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_STORAGE_KEY, next);
    applyTheme(next);
  });
}

function initMobileMenu() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navMenu = document.getElementById("nav-menu");
  if (!menuBtn || !navMenu) return;

  menuBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function initProjectModal() {
  const backdrop = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  if (!backdrop) return { openModal: () => {} };

  const closeModal = () => {
    backdrop.hidden = true;
    document.body.style.overflow = "";
  };

  const openModal = (project) => {
    populateProjectModal(project);
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  };

  closeBtn?.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !backdrop.hidden) closeModal();
  });

  return { openModal };
}

function initProjectFilters(allProjects, openModal) {
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("is-active"));
      button.classList.add("is-active");

      const category = button.dataset.filter;
      const filtered =
        category === "all"
          ? allProjects
          : allProjects.filter((item) => item.category === category);

      renderProjects(filtered, openModal);
    });
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  if (!form || !statusEl) return;

  const showStatus = (message, isError) => {
    statusEl.hidden = false;
    statusEl.textContent = message;
    statusEl.className = `form-status ${isError ? "is-error" : "is-success"}`;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();

    if (name.length < 2) {
      showStatus("Nama minimal harus 2 karakter.", true);
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      showStatus("Masukkan alamat email yang valid.", true);
      return;
    }
    if (message.length < 10) {
      showStatus("Pesan minimal harus 10 karakter.", true);
      return;
    }

    // Validasi berhasil. Pengiriman email sesungguhnya butuh backend / layanan form.
    showStatus(
      `Terima kasih, ${name}! Pesan berhasil divalidasi (mode demo lokal belum terhubung ke server email).`,
      false
    );
    form.reset();
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

function showLoadErrorBanner(error) {
  const banner = document.getElementById("error-banner");
  const detail = document.getElementById("error-banner-detail");
  if (!banner) return;
  banner.hidden = false;
  if (detail) {
    detail.textContent =
      window.location.protocol === "file:"
        ? "File dibuka langsung lewat file:// sehingga browser memblokir fetch() JSON (CORS). Jalankan lewat server lokal di Antigravity IDE (misalnya: python3 -m http.server 5500)."
        : `Detail: ${error.message}`;
  }
}

async function initApp() {
  initThemeToggle();
  initMobileMenu();
  initContactForm();
  initScrollReveal();

  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const { openModal } = initProjectModal();

  try {
    const data = await loadPortfolioData();
    renderProfile(data.profile);
    renderProjects(data.projects, openModal);
    renderSkills(data.skillCategories);
    renderTimeline(data.timeline);
    initProjectFilters(data.projects, openModal);
  } catch (error) {
    console.error("Gagal inisialisasi data portofolio:", error);
    showLoadErrorBanner(error);
  }
}

document.addEventListener("DOMContentLoaded", initApp);
