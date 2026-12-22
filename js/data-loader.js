/**
 * Bertanggung jawab hanya untuk mengambil data JSON lokal.
 * Pemisahan layer ini membuat sumber data mudah diganti ke REST API asli nanti.
 */
async function fetchJson(path) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Gagal memuat ${path} (HTTP ${response.status})`);
  }
  return response.json();
}

export async function loadPortfolioData() {
  const [profile, projectsPayload, skillsPayload, experiencePayload] = await Promise.all([
    fetchJson("./data/profile.json"),
    fetchJson("./data/projects.json"),
    fetchJson("./data/skills.json"),
    fetchJson("./data/experience.json"),
  ]);

  return {
    profile,
    projects: projectsPayload.projects ?? [],
    skillCategories: skillsPayload.categories ?? [],
    timeline: experiencePayload.timeline ?? [],
  };
}
