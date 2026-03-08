// Snippet — shiroui docs (code block copy & tab switching)
(function () {
  // Copy button
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".snippet > header > button[aria-label]");
    if (!btn) return;
    const snippet = btn.closest(".snippet");
    if (!snippet) return;
    const pre = snippet.querySelector("pre[data-active]") || snippet.querySelector("pre");
    if (!pre) return;
    const code = pre.querySelector("code");
    const text = (code || pre).textContent;
    navigator.clipboard.writeText(text).then(() => {
      const orig = btn.textContent;
      btn.textContent = "Copied";
      setTimeout(() => { btn.textContent = orig; }, 1500);
    });
  });

  // Tab switching
  document.addEventListener("click", (e) => {
    const tab = e.target.closest(".snippet > header > nav > button[data-tab]");
    if (!tab) return;
    const header = tab.closest("header");
    const snippet = tab.closest(".snippet");
    if (!header || !snippet) return;
    const panel = tab.getAttribute("data-tab");
    header.querySelectorAll("nav > button").forEach((b) => {
      b.removeAttribute("data-active");
    });
    tab.setAttribute("data-active", "");
    snippet.querySelectorAll("pre[data-panel]").forEach((p) => {
      if (p.getAttribute("data-panel") === panel) {
        p.setAttribute("data-active", "");
      } else {
        p.removeAttribute("data-active");
      }
    });
  });
})();
