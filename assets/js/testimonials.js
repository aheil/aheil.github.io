// <student-testimonials>: shows testimonials from window.TESTIMONIALS (see testimonials-data.js).
// Theming: reads CSS custom properties (--st-*) set by the site SCSS; fallbacks are light-mode values.
class StudentTestimonials extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.items = [];
    this.index = 0;
  }

  connectedCallback() {
    this.items = Array.isArray(window.TESTIMONIALS) ? window.TESTIMONIALS : [];
    if (!this.items.length) return;
    this.index = Math.floor(Math.random() * this.items.length);
    this.render();
    this.paused = false;
    this.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.addEventListener("mouseenter", () => this.pause());
    this.addEventListener("mouseleave", () => this.resume());
    this.addEventListener("focusin", () => this.pause());
    this.addEventListener("focusout", () => this.resume());
    this.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") this.show(this.index - 1, true);
      if (e.key === "ArrowRight") this.show(this.index + 1, true);
    });
    this.addEventListener("touchstart", (e) => (this.touchX = e.changedTouches[0].clientX), { passive: true });
    this.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - this.touchX;
      if (Math.abs(dx) > 50) this.show(this.index + (dx < 0 ? 1 : -1));
    });
    this.start();
  }

  disconnectedCallback() {
    clearInterval(this.timer);
  }

  start() {
    clearInterval(this.timer);
    if (this.reduceMotion || this.items.length < 2) return;
    this.timer = setInterval(() => {
      if (!this.paused) this.show(this.index + 1);
    }, 8000);
  }

  pause() {
    this.paused = true;
  }

  resume() {
    this.paused = false;
    this.start();
  }

  show(i, keepFocus = false) {
    this.index = (i + this.items.length) % this.items.length;
    const hadFocus = keepFocus || this.shadowRoot.activeElement !== null;
    this.render();
    if (hadFocus) this.shadowRoot.querySelector(".dot[aria-current='true']")?.focus();
  }

  avatar(item) {
    return item.image ? `<img class="avatar" src="${this.esc(item.image)}" alt="" loading="lazy">` : "";
  }

  esc(value) {
    const el = document.createElement("div");
    el.textContent = value ?? "";
    return el.innerHTML.replace(/"/g, "&quot;");
  }

  card(item) {
    const source = [item.name, item.origin].filter(Boolean).map((v) => this.esc(v)).join(", ");
    return `<figure>
        <blockquote>„${this.esc(item.text)}“</blockquote>
        <figcaption>${this.avatar(item)}<span>${source}</span></figcaption>
      </figure>`;
  }

  // Shows the current testimonial and the next two, on narrow screens only the current one
  render() {
    const count = Math.min(3, this.items.length);
    const cards = Array.from({ length: count }, (_, i) => this.items[(this.index + i) % this.items.length]);
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; margin-top: 24px; }
        .cards { display: grid; grid-template-columns: repeat(${count}, minmax(0, 1fr)); gap: 16px; min-height: 220px; }
        figure {
          margin: 0; padding: 20px; border: 1px solid var(--st-border, #d6d9de); border-radius: 16px;
          display: flex; flex-direction: column; justify-content: space-between; gap: 24px;
          background: var(--st-bg, #fff);
          color: var(--st-text, #1d1d1f);
        }
        blockquote {
          margin: 0; font-size: 17px; line-height: 1.5;
          overflow-wrap: break-word; hyphens: auto;
        }
        figcaption { display: flex; align-items: center; gap: 12px; font: 13px/1.5 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: var(--st-muted, #6b6b70); }
        .avatar { width: 40px; height: 40px; border-radius: 50%; object-fit: cover; }
        .dots { display: flex; justify-content: center; margin-top: 16px; }
        .dot { width: 28px; height: 28px; padding: 0; border: 0; background: none; cursor: pointer; }
        .dot::before {
          content: ""; display: block; width: 8px; height: 8px; margin: auto; border-radius: 50%;
          background: var(--st-accent, #6b6b70); opacity: 0.35;
        }
        .dot[aria-current="true"]::before { opacity: 1; }
        @media (max-width: 767.98px) {
          .cards { grid-template-columns: minmax(0, 1fr); }
          figure:nth-child(n + 2) { display: none; }
        }
      </style>
      <div class="cards">${cards.map((item) => this.card(item)).join("")}</div>
      <div class="dots">
        ${this.items
          .map(
            (_, i) =>
              `<button class="dot" data-i="${i}" aria-label="Stimme ${i + 1} von ${this.items.length}" aria-current="${i === this.index}"></button>`
          )
          .join("")}
      </div>`;
    this.shadowRoot.querySelectorAll(".dot").forEach((dot) =>
      dot.addEventListener("click", () => this.show(Number(dot.dataset.i)))
    );
  }
}

customElements.define("student-testimonials", StudentTestimonials);
