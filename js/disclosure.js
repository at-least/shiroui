// Disclosure — shiroui
// Accordion behavior: only one details open at a time within .disclosure-group
(function () {
  document.addEventListener("toggle", (e) => {
    const details = e.target;
    if (details.tagName !== "DETAILS" || !details.open) return;

    const group = details.closest(".disclosure-group");
    if (!group) return;

    group.querySelectorAll("details[open]").forEach((d) => {
      if (d !== details) d.open = false;
    });
  }, true);
})();
