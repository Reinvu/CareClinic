import { newsItems as defaultNewsItems } from "../data.js";
import { showToast } from "../ui.js";

const STORAGE_KEY = "careclinic_news";
const CATEGORIES = ["График", "Регламент", "События"];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function loadNews() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultNewsItems));
      return [...defaultNewsItems];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...defaultNewsItems];
  } catch {
    return [...defaultNewsItems];
  }
}

function saveNews(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage errors
  }
}

function formatCurrentDate() {
  const formatted = new Date().toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
  return formatted.replace(/\s?г\.$/, "");
}

function renderCard(item) {
  return `
        <article class="card news-card" data-category="${escapeHtml(item.category)}" data-id="${escapeHtml(item.id)}">
          <div class="news-card-head">
            <div class="news-meta">
              <span class="badge badge-neutral">— ${escapeHtml(item.category)}</span>
              <span>${escapeHtml(item.date)}</span>
              <span>•</span>
              <span>${escapeHtml(item.author)}</span>
            </div>
            <div class="news-actions">
              <button
                type="button"
                class="news-action-btn"
                data-action="edit"
                data-id="${escapeHtml(item.id)}"
                aria-label="Редактировать"
                title="Редактировать"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M12 20h9"></path>
                  <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"></path>
                </svg>
              </button>
              <button
                type="button"
                class="news-action-btn news-action-btn--danger"
                data-action="delete"
                data-id="${escapeHtml(item.id)}"
                aria-label="Удалить"
                title="Удалить"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
                  <path d="M10 11v6"></path>
                  <path d="M14 11v6"></path>
                  <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
                </svg>
              </button>
            </div>
          </div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.text)}</p>
        </article>`;
}

function updateUnreadBadge(count) {
  const badge = document.getElementById("unreadBadge");
  if (badge) badge.textContent = String(count);
}

export function renderNewsPage() {
  const allCategories = ["Все", ...CATEGORIES];
  const allItems = loadNews();

  const filtersHtml = allCategories
    .map(
      (cat, i) =>
        `<button class="filter-btn ${i === 0 ? "active" : ""}" data-filter="${cat}">${cat}</button>`
    )
    .join("");

  const optionsHtml = CATEGORIES.map(
    (cat) => `<option value="${cat}">${cat}</option>`
  ).join("");

  const cardsHtml = allItems.length
    ? allItems.map(renderCard).join("")
    : `<p class="empty-state">Новостей пока нет.</p>`;

  return `
    <section class="page-header">
      <h1>Новости и объявления</h1>
      <p class="page-subtitle">Изменения в графиках смен, обновления медицинских протоколов и внутренние события клиники.</p>
    </section>

    <div class="news-toolbar">
      <div class="filter-bar">${filtersHtml}</div>
      <button type="button" id="addNewsBtn" class="btn btn-primary">Добавить</button>
    </div>

    <div id="newsList" class="grid">${cardsHtml}</div>

    <div id="newsModal" class="modal" aria-hidden="true">
      <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="newsModalTitle">
        <div class="modal-header">
          <h2 id="newsModalTitle">Новое объявление</h2>
          <button type="button" id="newsModalClose" class="icon-btn" aria-label="Закрыть">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <form id="newsForm" class="modal-form">
          <label class="form-field">
            <span>Тег</span>
            <select name="category" required>${optionsHtml}</select>
          </label>

          <label class="form-field">
            <span>Кто опубликовал</span>
            <input type="text" name="author" placeholder="Например: Отдел кадров" required />
          </label>

          <label class="form-field">
            <span>Заголовок</span>
            <input type="text" name="title" placeholder="Краткий заголовок объявления" required />
          </label>

          <label class="form-field">
            <span>Сообщение</span>
            <textarea name="text" rows="4" placeholder="Текст новости или объявления..." required></textarea>
          </label>

          <div class="modal-actions">
            <button type="button" id="newsModalCancel" class="btn">Отмена</button>
            <button type="submit" id="newsModalSubmit" class="btn btn-primary">Опубликовать</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

export function bindNewsEvents() {
  const buttons = document.querySelectorAll(".filter-btn");
  const newsList = document.getElementById("newsList");
  const addBtn = document.getElementById("addNewsBtn");
  const modal = document.getElementById("newsModal");
  const modalTitle = document.getElementById("newsModalTitle");
  const modalSubmit = document.getElementById("newsModalSubmit");
  const closeBtn = document.getElementById("newsModalClose");
  const cancelBtn = document.getElementById("newsModalCancel");
  const form = document.getElementById("newsForm");

  let activeFilter = "Все";
  let editingId = null;

  function applyFilter(filter) {
    activeFilter = filter;
    buttons.forEach((b) => b.classList.toggle("active", b.dataset.filter === filter));
    newsList.querySelectorAll(".news-card").forEach((card) => {
      card.style.display =
        filter === "Все" || card.dataset.category === filter ? "flex" : "none";
    });
  }

  function renderList(items) {
    newsList.innerHTML = items.length
      ? items.map(renderCard).join("")
      : `<p class="empty-state">Новостей пока нет.</p>`;
    updateUnreadBadge(items.length);
    applyFilter(activeFilter);
  }

  function openModal(item = null) {
    if (item) {
      editingId = item.id;
      modalTitle.textContent = "Редактировать объявление";
      modalSubmit.textContent = "Сохранить";
      form.elements.category.value = item.category;
      form.elements.author.value = item.author;
      form.elements.title.value = item.title;
      form.elements.text.value = item.text;
    } else {
      editingId = null;
      modalTitle.textContent = "Новое объявление";
      modalSubmit.textContent = "Опубликовать";
      form.reset();
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    const authorInput = form.querySelector('input[name="author"]');
    if (authorInput) authorInput.focus();
  }

  function closeModal() {
    editingId = null;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    form.reset();
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
  });

  addBtn.addEventListener("click", () => openModal());
  closeBtn.addEventListener("click", closeModal);
  cancelBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });

  newsList.addEventListener("click", (e) => {
    const actionBtn = e.target.closest(".news-action-btn");
    if (!actionBtn) return;

    const action = actionBtn.dataset.action;
    const id = actionBtn.dataset.id;
    const items = loadNews();

    if (action === "edit") {
      const target = items.find((item) => String(item.id) === id);
      if (target) openModal(target);
      return;
    }

    if (action === "delete") {
      const nextItems = items.filter((item) => String(item.id) !== id);
      saveNews(nextItems);
      renderList(nextItems);
      showToast("Объявление удалено");
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const category = String(formData.get("category") || "").trim();
    const author = String(formData.get("author") || "").trim();
    const title = String(formData.get("title") || "").trim();
    const text = String(formData.get("text") || "").trim();

    if (!category || !author || !title || !text) return;

    const items = loadNews();

    if (editingId !== null) {
      const updatedItems = items.map((item) =>
        String(item.id) === String(editingId)
          ? { ...item, category, author, title, text }
          : item
      );
      saveNews(updatedItems);
      renderList(updatedItems);
      closeModal();
      showToast("Объявление обновлено");
    } else {
      const newItem = {
        id: Date.now(),
        category,
        date: formatCurrentDate(),
        author,
        title,
        text
      };
      const nextItems = [newItem, ...items];
      saveNews(nextItems);
      activeFilter = activeFilter === "Все" ? "Все" : category;
      renderList(nextItems);
      closeModal();
      showToast("Объявление добавлено");
    }
  });

  updateUnreadBadge(loadNews().length);
}
