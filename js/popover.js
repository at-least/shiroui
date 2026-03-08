// Popover — shiroui
(function () {
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[popovertarget]");
    if (!trigger) return;

    const targetId = trigger.getAttribute("popovertarget");
    const popover = document.getElementById(targetId);
    if (!popover) return;

    // Positioning: place below the trigger
    const rect = trigger.getBoundingClientRect();
    popover.style.position = "fixed";
    popover.style.top = `${rect.bottom + 4}px`;
    popover.style.left = `${rect.left}px`;
  });
})();
