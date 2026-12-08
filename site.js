const gallery = document.querySelector("[data-gallery]");

if (gallery) {
  const tabList = gallery.querySelector("[data-tabs]");
  const tabs = [...tabList.querySelectorAll("button[data-panel]")];
  const panels = tabs.map((tab) => document.getElementById(tab.dataset.panel));

  function selectTab(selectedIndex, focus = false) {
    tabs.forEach((tab, index) => {
      const selected = index === selectedIndex;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[index].hidden = !selected;
    });
    if (focus) tabs[selectedIndex].focus();
  }

  tabList.setAttribute("role", "tablist");
  tabs.forEach((tab, index) => {
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panels[index].id);
    panels[index].setAttribute("role", "tabpanel");
    panels[index].setAttribute("aria-labelledby", tab.id);
    panels[index].tabIndex = 0;

    tab.addEventListener("click", () => selectTab(index));
    tab.addEventListener("keydown", (event) => {
      const target = {
        ArrowLeft: (index - 1 + tabs.length) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[event.key];
      if (typeof target !== "number") return;
      event.preventDefault();
      selectTab(target, true);
    });
  });

  selectTab(0);
  tabList.hidden = false;
}
