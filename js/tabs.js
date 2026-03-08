// Tabs — shiroui
(function () {
  document.addEventListener("click", (e) => {
    const tab = e.target.closest(".tab");
    if (!tab) return;

    const tabs = tab.closest(".tabs");
    if (!tabs) return;

    const targetId = tab.getAttribute("aria-controls");
    if (!targetId) return;

    tabs.querySelectorAll(".tab").forEach((t) => {
      t.setAttribute("aria-selected", "false");
      t.classList.remove("active");
    });

    tab.setAttribute("aria-selected", "true");
    tab.classList.add("active");

    const container = tabs.closest("[data-tabs]") || tabs.parentElement;
    if (!container) return;

    container.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.hidden = panel.id !== targetId;
    });
  });

  document.addEventListener("keydown", (e) => {
    const tab = e.target.closest(".tab");
    if (!tab) return;

    const tabs = tab.closest(".tabs");
    if (!tabs) return;

    const allTabs = [...tabs.querySelectorAll(".tab:not(:disabled)")];
    const index = allTabs.indexOf(tab);

    let next;
    if (e.key === "ArrowRight") {
      next = allTabs[(index + 1) % allTabs.length];
    } else if (e.key === "ArrowLeft") {
      next = allTabs[(index - 1 + allTabs.length) % allTabs.length];
    } else if (e.key === "Home") {
      next = allTabs[0];
    } else if (e.key === "End") {
      next = allTabs.at(-1);
    }

    if (next) {
      e.preventDefault();
      next.focus();
      next.click();
    }
  });
})();
