// Popover — shiroui
(function () {
  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[popovertarget]");
    if (!trigger) return;

    var targetId = trigger.getAttribute("popovertarget");
    var popover = document.getElementById(targetId);
    if (!popover) return;

    // Only position when opening, not closing
    if (!popover.matches(":popover-open")) return;

    var rect = trigger.getBoundingClientRect();
    popover.style.position = "fixed";
    popover.style.top = "0";
    popover.style.left = "0";

    var popRect = popover.getBoundingClientRect();
    var vw = window.innerWidth;
    var vh = window.innerHeight;

    var top = rect.bottom + 4;
    var left = rect.left;

    // Flip above if it would overflow below
    if (top + popRect.height > vh) {
      top = rect.top - popRect.height - 4;
    }
    // Clamp left so it doesn't overflow right edge
    if (left + popRect.width > vw) {
      left = vw - popRect.width - 8;
    }
    if (left < 8) left = 8;

    popover.style.top = top + "px";
    popover.style.left = left + "px";
  });
})();
