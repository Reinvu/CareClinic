export function initSidebar() {
  const sidebar = document.getElementById("sidebar");
  const toggleBtn = document.getElementById("menuToggle");
  const closeBtn = document.getElementById("menuClose");

  let isPinned = false;
  let suppressHoverOpen = false;
  let closeTimer = null;

  function clearCloseTimer() {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
  }

  function openMenu({ pin = false } = {}) {
    clearCloseTimer();
    sidebar.classList.add("open");
    document.body.classList.add("sidebar-open");
    if (pin) {
      isPinned = true;
      document.body.classList.add("sidebar-pinned");
      sidebar.classList.add("pinned");
    }
    sidebar.setAttribute("aria-hidden", "false");
    toggleBtn.setAttribute("aria-expanded", "true");
  }

  function closeMenu({ force = false } = {}) {
    clearCloseTimer();
    if (isPinned && !force) return;
    if (force) suppressHoverOpen = true;
    isPinned = false;
    sidebar.classList.remove("open", "pinned");
    document.body.classList.remove("sidebar-open", "sidebar-pinned");
    sidebar.setAttribute("aria-hidden", "true");
    toggleBtn.setAttribute("aria-expanded", "false");
  }

  function scheduleClose() {
    if (isPinned) return;
    clearCloseTimer();
    closeTimer = setTimeout(() => {
      if (!isPinned) closeMenu();
    }, 20);
  }

  toggleBtn.addEventListener("click", () => {
    if (isPinned) {
      closeMenu({ force: true });
    } else {
      openMenu({ pin: true });
    }
  });

  toggleBtn.addEventListener("mouseenter", () => {
    if (!isPinned && !suppressHoverOpen) openMenu();
  });

  toggleBtn.addEventListener("mouseleave", () => {
    suppressHoverOpen = false;
  });

  document.addEventListener("mousemove", (e) => {
    if (isPinned || !sidebar.classList.contains("open")) return;
    const sidebarRight = sidebar.getBoundingClientRect().right;
    if (e.clientX <= sidebarRight) {
      clearCloseTimer();
    } else {
      scheduleClose();
    }
  });

  document.addEventListener("mouseleave", () => {
    if (!isPinned && sidebar.classList.contains("open")) {
      scheduleClose();
    }
  });

  closeBtn.addEventListener("click", () => closeMenu({ force: true }));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu({ force: true });
  });

  return { closeMenu };
}

let toastTimer;
export function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

export async function copyToClipboard(text, label = "Скопировано") {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${label}: ${text.length > 36 ? text.slice(0, 36) + "…" : text}`);
  } catch {
    showToast("Не удалось скопировать текст");
  }
}