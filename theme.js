(() => {
  const key = "ssh-vault-appearance";
  const root = document.documentElement;
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  let appearance = "light";

  try {
    const preference = localStorage.getItem(key);
    if (preference === "dark" || preference === "system") appearance = preference;
  } catch {
    // The default appearance works when storage is unavailable.
  }

  function applyAppearance() {
    const dark = appearance === "dark" || (appearance === "system" && system.matches);
    root.dataset.theme = dark ? "dark" : "light";
  }

  applyAppearance();
  system.addEventListener("change", applyAppearance);

  document.addEventListener("DOMContentLoaded", () => {
    const control = document.querySelector("[data-theme-control]");
    if (!control) return;

    const select = control.querySelector("[data-theme-select]");
    select.value = appearance;
    control.hidden = false;

    select.addEventListener("change", () => {
      appearance = select.value;
      applyAppearance();

      try {
        localStorage.setItem(key, appearance);
      } catch {
        // The selected appearance still applies to the current page.
      }
    });
  });
})();
