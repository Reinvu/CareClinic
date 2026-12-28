import { clinicData } from "../data.js";

export function renderAboutPage() {
  const statsHtml = clinicData.stats
    .map(
      (s) => `
      <div class="card">
        <div class="stat-value">${s.value}</div>
        <div class="stat-label">${s.label}</div>
      </div>`
    )
    .join("");

  const departmentsHtml = clinicData.departments
    .map(
      (d) => `
      <div class="card">
        <h3>${d.title}</h3>
        <p>${d.text}</p>
      </div>`
    )
    .join("");

  return `
    <section class="page-header">
      <h1>${clinicData.name}</h1>
      <p class="page-subtitle">${clinicData.description}</p>
    </section>

    <div class="grid grid-3">
      ${statsHtml}
    </div>

    <div class="section">
      <h2 class="section-title">Основные направления работы</h2>
      <div class="grid grid-2">
        ${departmentsHtml}
      </div>
    </div>
  `;
}