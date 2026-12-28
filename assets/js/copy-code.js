// Copy button for the code blocks in blog posts and on the fam-board pages
// (loaded in _layouts/post.html and _layouts/page.html).
(function () {
  const icons = {
    copy: '<path d="M7 7V4.5A1.5 1.5 0 0 1 8.5 3h7A1.5 1.5 0 0 1 17 4.5v7a1.5 1.5 0 0 1-1.5 1.5H13"/><rect x="3" y="7" width="10" height="10" rx="1.5"/>',
    done: '<path d="M4 10.5l4 4 8-9"/>',
    failed: '<path d="M5 5l10 10M15 5L5 15"/>',
  };
  const labels = { copy: "Code kopieren", done: "Kopiert", failed: "Kopieren nicht möglich" };

  function show(button, state) {
    button.dataset.state = state;
    button.title = labels[state];
    button.setAttribute("aria-label", labels[state]);
    button.innerHTML = `<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[state]}</svg>`;
  }

  document.querySelectorAll(".markdown-body pre").forEach((pre) => {
    // The button sits beside the scrolling block, so it stays in place when long lines are scrolled
    const box = document.createElement("div");
    box.className = "code-box";
    pre.replaceWith(box);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy-button";
    show(button, "copy");

    let timer;
    button.addEventListener("click", async () => {
      let state = "done";
      try {
        await navigator.clipboard.writeText(pre.textContent.replace(/\n+$/, ""));
      } catch {
        state = "failed";
      }
      show(button, state);
      clearTimeout(timer);
      timer = setTimeout(() => show(button, "copy"), 2000);
    });

    box.append(pre, button);
  });
})();
