import { staffTools, staffChecklist } from "../data.js";

export function renderStaffPage() {
  const toolsHtml = staffTools
    .map(
      (tool) => `
      <div class="card">
        <div style="margin-bottom: 10px;">
          <span class="badge badge-soft">${tool.tag}</span>
        </div>
        <h3>${tool.title}</h3>
        <p>${tool.text}</p>
      </div>`
    )
    .join("");

  const checklistHtml = staffChecklist
    .map((item) => `<li style="margin-bottom: 8px; color: var(--text-secondary); font-size: 14px;">${item}</li>`)
    .join("");

  return `
    <section class="page-header">
      <h1>Для сотрудников</h1>
      <p class="page-subtitle">Рабочие сервисы, внутренние контакты и памятка для новых специалистов CareClinic.</p>
    </section>

    <div class="grid grid-2">
      ${toolsHtml}
    </div>

    <div class="section">
      <div class="card">
        <h3>Чек-лист адаптации (для новых сотрудников)</h3>
        <ol style="padding-left: 20px; margin: 12px 0 0;">
          ${checklistHtml}
        </ol>
      </div>
    </div>
  `;
}