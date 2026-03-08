// Sidebar — shiroui docs
(function () {
  const toggle = document.querySelector("[data-sidebar-toggle]");
  const sidebar = document.getElementById("docs-sidebar");
  const overlay = document.querySelector("[data-sidebar-overlay]");
  if (!toggle || !sidebar) return;

  function open() {
    sidebar.setAttribute("data-open", "");
    toggle.setAttribute("aria-expanded", "true");
    if (overlay) overlay.setAttribute("data-open", "");
  }

  function close() {
    sidebar.removeAttribute("data-open");
    toggle.setAttribute("aria-expanded", "false");
    if (overlay) overlay.removeAttribute("data-open");
  }

  toggle.addEventListener("click", () => {
    if (sidebar.hasAttribute("data-open")) {
      close();
    } else {
      open();
    }
  });

  if (overlay) {
    overlay.addEventListener("click", close);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sidebar.hasAttribute("data-open")) {
      if (document.querySelector("dialog[open]")) return;
      close();
    }
  });
})();
