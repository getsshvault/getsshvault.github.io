const mobileMenu = document.querySelector("[data-mobile-menu]");

if (mobileMenu) {
  const menuToggle = mobileMenu.querySelector("summary");

  mobileMenu.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !mobileMenu.open) return;

    event.preventDefault();
    mobileMenu.open = false;
    menuToggle.focus();
  });

  mobileMenu.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) return;

    mobileMenu.open = false;
    if (link.origin === window.location.origin && link.pathname === window.location.pathname) {
      document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
    }
  });

  document.addEventListener("click", (event) => {
    if (mobileMenu.open && !mobileMenu.contains(event.target)) {
      mobileMenu.open = false;
    }
  });
}

const desktop = window.matchMedia("(min-width: 841px)");

desktop.addEventListener("change", (event) => {
  if (event.matches && mobileMenu) mobileMenu.open = false;
});

const demo = document.querySelector("[data-demo]");

if (demo) {
  const tabList = demo.querySelector("[data-demo-tabs]");
  const tabs = Array.from(tabList.querySelectorAll("button"));
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));

  function selectTab(index) {
    tabs.forEach((tab, position) => {
      const selected = position === index;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[position].hidden = !selected;
    });
  }

  function setTabOrientation() {
    tabList.setAttribute("aria-orientation", desktop.matches ? "vertical" : "horizontal");
  }

  tabList.setAttribute("role", "tablist");
  tabList.setAttribute("aria-label", "Product preview");
  setTabOrientation();
  desktop.addEventListener("change", setTabOrientation);

  tabs.forEach((tab, index) => {
    const panel = panels[index];
    tab.setAttribute("role", "tab");
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tab.id);
    panel.tabIndex = 0;

    tab.addEventListener("click", () => selectTab(index));

    tab.addEventListener("keydown", (event) => {
      const nextKey = desktop.matches ? "ArrowDown" : "ArrowRight";
      const previousKey = desktop.matches ? "ArrowUp" : "ArrowLeft";
      let next;

      switch (event.key) {
        case nextKey:
          next = (index + 1) % tabs.length;
          break;
        case previousKey:
          next = (index + tabs.length - 1) % tabs.length;
          break;
        case "Home":
          next = 0;
          break;
        case "End":
          next = tabs.length - 1;
          break;
        default:
          return;
      }

      event.preventDefault();
      selectTab(next);
      tabs[next].focus();
    });
  });

  selectTab(0);
  demo.classList.add("has-tabs");
  tabList.hidden = false;
}

const verification = document.getElementById("verify-download");

if (verification) {
  function revealVerification() {
    if (window.location.hash === "#verify-download") verification.open = true;
  }

  window.addEventListener("hashchange", revealVerification);
  revealVerification();

  const verificationSummary = verification.querySelector("summary");
  for (const link of document.querySelectorAll('a[href="#verify-download"]')) {
    link.addEventListener("click", () => {
      verification.open = true;
      verificationSummary.focus({ preventScroll: true });
    });
  }

  if (navigator.clipboard) {
    const status = verification.querySelector("[data-copy-status]");

    for (const button of verification.querySelectorAll("[data-copy]")) {
      const target = document.getElementById(button.dataset.copy);
      let resetCopyLabel;

      button.hidden = false;
      button.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(target.textContent.trim());
          status.textContent = button.getAttribute("aria-label").replace("Copy ", "Copied ");
          button.textContent = "Copied";
          clearTimeout(resetCopyLabel);
          resetCopyLabel = setTimeout(() => { button.textContent = "Copy"; }, 1800);
        } catch {
          const range = document.createRange();
          range.selectNodeContents(target);
          const selection = window.getSelection();
          selection.removeAllRanges();
          selection.addRange(range);
          status.textContent = "Clipboard unavailable. Text selected for manual copying.";
        }
      });
    }
  }
}
