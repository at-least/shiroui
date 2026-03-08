// Dialog — shiroui
(function () {
  function closeDialog(dialog) {
    if (!dialog.open) return;
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations();
    if (animations.length === 0) {
      dialog.close();
      dialog.removeAttribute("data-closing");
      return;
    }
    Promise.all(animations.map((a) => a.finished)).then(() => {
      dialog.close();
      dialog.removeAttribute("data-closing");
    });
  }

  document.addEventListener("click", (e) => {
    const closeBtn = e.target.closest(".dialog-close");
    if (closeBtn) {
      const dialog = closeBtn.closest("dialog");
      if (dialog) closeDialog(dialog);
    }
  });

  document.addEventListener("click", (e) => {
    const dialog = e.target.closest("dialog");
    if (dialog && dialog.open && e.target === dialog) {
      closeDialog(dialog);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const dialog = document.querySelector("dialog[open]");
      if (dialog) {
        e.preventDefault();
        closeDialog(dialog);
      }
    }
  });

  window.shiroDialog = { close: closeDialog };
})();
