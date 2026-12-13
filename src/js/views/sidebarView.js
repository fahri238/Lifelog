class SidebarView {
  parentEl = document.querySelector(".menus");
  menusEl = document.querySelectorAll(".menu");
  contentsEl = document.querySelectorAll(".section-container");
  iconsEl = document.querySelectorAll(".menu__icon");
  _activitiesContainer = document.querySelector("#activities");
  _activityMenu = document.getElementById("activity-menu");

  _btnCategory = document.querySelectorAll(".btn-category");


  setFocusMenu(handler) {
    this.parentEl.addEventListener("click", (e) => {
      e.preventDefault();
      const selectEl = e.target.closest(".menu");
      if (!selectEl) return;

      this.menusEl.forEach((menu) => menu.classList.remove("menu__focus"));
      selectEl.classList.add("menu__focus");

      const selectedIcon = selectEl.querySelector(".menu__icon");
      const classIcon = this.getBaseIcon(selectedIcon);
      const classIconActive = `${classIcon}-fill`;

      this.iconsEl.forEach((icon) => {
        const baseIcon = this.getBaseIcon(icon);
        const activeIcon = `${baseIcon}-fill`;
        icon.classList.replace(activeIcon, baseIcon);
      });
      selectedIcon.classList.replace(classIcon, classIconActive);

      this.contentsEl.forEach((content) => content.classList.add("hidden"));
      const targetId = selectEl.getAttribute("href");

      // selected content
      const targetContent = document.querySelector(targetId);
      if (targetContent) targetContent.classList.remove("hidden");

      // default detail value, when activities container get clicked
      if (!this._activitiesContainer.classList.contains("hidden"))
        return handler();
    });
  }

  getBaseIcon(iconEl) {
    return [...iconEl.classList].at(0).includes("-fill")
      ? [...iconEl.classList].at(0).replace("-fill", "")
      : [...iconEl.classList].at(0);
  }

  moveToActivitiesMenu(
    categoryFocus = document.querySelector(".all-category"),
  ) {
    this.menusEl.forEach((menu) => menu.classList.remove("menu__focus"));
    this._activityMenu.classList.add("menu__focus");

    const dashboardIcon = document.querySelector(".bi-grid-1x2-fill");
    const activitiesIcon = document.querySelector(".bi-clipboard");
    dashboardIcon.classList.replace("bi-grid-1x2-fill", "bi-grid-1x2");
    activitiesIcon.classList.replace("bi-clipboard", "bi-clipboard-fill");

    this.contentsEl.forEach((content) => content.classList.add("hidden"));
    this._activitiesContainer.classList.remove("hidden");

    this._btnCategory.forEach((btn) =>
      btn.classList.remove("btn-category-focus"),
    );
    categoryFocus.classList.add("btn-category-focus");
  }
}

export default new SidebarView();
