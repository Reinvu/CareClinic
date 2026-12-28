import { requisitesList } from "../data.js";
import { copyToClipboard } from "../ui.js";

export function renderRequisitesPage() {
  const rowsHtml = requisitesList
    .map(
      (row) => `
      <div class="req-row">
        <div>
          <div class="req-label">${row.label}</div>
          <div class="req-value">${row.value}</div>
        </div>
        <button class="btn copy-btn" data-copy="${row.value}" data-label="${row.label}">
          Копировать
        </button>
      </div>`
    )
    .join("");

  return `
    <section class="page-header">
      <h1>Реквизиты</h1>
    </section>

    <div style="margin-bottom: 16px;">
      <button id="copyAllRequisites" class="btn btn-primary">
        Скопировать все реквизиты
      </button>
    </div>

    <div class="card">
      ${rowsHtml}
    </div>
  `;
}

export function bindRequisitesEvents() {
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyToClipboard(btn.dataset.copy, btn.dataset.label);
    });
  });

  const copyAllBtn = document.getElementById("copyAllRequisites");
  if (copyAllBtn) {
    copyAllBtn.addEventListener("click", () => {
      const fullText = requisitesList.map((r) => `${r.label}: ${r.value}`).join("\n");
      copyToClipboard(fullText, "Все реквизиты скопированы");
    });
  }
}