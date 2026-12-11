const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Back to top
const toTop = document.getElementById("to-top");
if (toTop) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
      toTop.hidden = false;
    } else {
      toTop.hidden = true;
    }
  });

  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0 });
    document.getElementById("main").focus();
  });
}

// Tabs (without JS, every panel stays visible)
const tabLists = document.querySelectorAll('[role="tablist"]');

tabLists.forEach(function (tabList) {
  const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));

  function selectTab(selected) {
    tabs.forEach(function (tab) {
      const panel = document.getElementById(tab.getAttribute("aria-controls"));
      if (tab === selected) {
        tab.setAttribute("aria-selected", "true");
        tab.tabIndex = 0;
        panel.hidden = false;
      } else {
        tab.setAttribute("aria-selected", "false");
        tab.tabIndex = -1;
        panel.hidden = true;
      }
    });
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      selectTab(tab);
    });

    tab.addEventListener("keydown", function (event) {
      let next = null;
      if (event.key === "ArrowRight") {
        next = tabs[(index + 1) % tabs.length];
      } else if (event.key === "ArrowLeft") {
        next = tabs[(index - 1 + tabs.length) % tabs.length];
      }
      if (next) {
        selectTab(next);
        next.focus();
      }
    });
  });

  selectTab(tabs[0]);
});
