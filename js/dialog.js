// Dialog — shiroui
(function () {
  function closeDialog(dialog) {
    if (!dialog.open || dialog.hasAttribute("data-closing")) return;
    dialog.setAttribute("data-closing", "");
    // Wait one frame so the browser starts the data-closing animation
    requestAnimationFrame(function () {
      var animations = dialog.getAnimations();
      if (animations.length === 0) {
        dialog.close();
        dialog.removeAttribute("data-closing");
        return;
      }
      Promise.all(animations.map(function (a) { return a.finished; })).then(function () {
        dialog.close();
        dialog.removeAttribute("data-closing");
      }).catch(function () {
        if (dialog.open) dialog.close();
        dialog.removeAttribute("data-closing");
      });
    });
  }

  document.addEventListener("click", function (e) {
    var closeBtn = e.target.closest(".dialog-close");
    if (closeBtn) {
      var dialog = closeBtn.closest("dialog");
      if (dialog) closeDialog(dialog);
      return;
    }
    var dialog = e.target.closest("dialog");
    if (dialog && dialog.open && e.target === dialog) {
      closeDialog(dialog);
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      var openDialogs = document.querySelectorAll("dialog[open]");
      var dialog = openDialogs.length ? openDialogs[openDialogs.length - 1] : null;
      if (dialog) {
        e.preventDefault();
        closeDialog(dialog);
      }
    }
  });

  window.shiroDialog = { close: closeDialog };
})();
