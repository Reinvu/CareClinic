import { initSidebar } from "./ui.js";
import { renderAboutPage } from "./pages/about.js";
import { renderStaffPage } from "./pages/staff.js";
import { renderNewsPage, bindNewsEvents } from "./pages/news.js";
import { renderRequisitesPage, bindRequisitesEvents } from "./pages/requisites.js";

const routes = {
  about: { title: "О клинике", render: renderAboutPage },
  staff: { title: "Для сотрудников", render: renderStaffPage },
  news: { title: "Новости и объявления", render: renderNewsPage, bind: bindNewsEvents },
  requisites: { title: "Реквизиты", render: renderRequisitesPage, bind: bindRequisitesEvents }
};

const appEl = document.getElementById("app");
const pageTitleEl = document.getElementById("currentPageTitle");
const { closeMenu } = initSidebar();

function navigate() {
  const hash = window.location.hash.replace("#", "") || "about";
  const routeKey = routes[hash] ? hash : "about";
  const route = routes[routeKey];

  appEl.innerHTML = route.render();
  if (route.bind) route.bind();

  pageTitleEl.textContent = route.title;
  document.title = `${route.title} — CareClinic`;

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.route === routeKey);
  });

  closeMenu();
  window.scrollTo({ top: 0, behavior: "instant" });
}

window.addEventListener("hashchange", navigate);
window.addEventListener("DOMContentLoaded", navigate);