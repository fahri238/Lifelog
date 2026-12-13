class SearchView {
  _searchEl = document.querySelectorAll(".header__search-bar")[0];

  searchHandler(activities, submitHandler) {
    const suggestionOutput = document.querySelector(
      ".header__output-suggestion",
    );
    const formSearch = document.querySelector(".header__search-container");
    let output = [];

    this._searchEl.addEventListener("input", (e) => {
      const keyword = e.target.value.toLowerCase();
      output = activities.filter((activity) =>
        activity.title.toLowerCase().includes(keyword),
      );

      suggestionOutput.classList.remove("hidden");

      this._searchEl.style.borderRadius =
        output.length === 0
          ? "var(--border-radius-default)"
          : "var(--border-radius-default) var(--border-radius-default) 0 0";

      suggestionOutput.replaceChildren();
      output.slice(0, 5).forEach((activity) => {
        suggestionOutput.insertAdjacentHTML(
          "afterbegin",
          this._itemMarkup(activity),
        );
      });
    });

    document.addEventListener("click", (e) => {
      const selectedEl = Boolean(e.target.closest(".header__search-bar"));

      if (!selectedEl) {
        suggestionOutput.classList.add("hidden");
        this._searchEl.style.borderRadius = "var(--border-radius-default)";
      }
    });

    formSearch.addEventListener("submit", (e) => {
      e.preventDefault();
      this._searchEl.value = "";
      submitHandler(output);
    });
  }

  _itemMarkup(activity) {
    return `
    <li class="suggestion-item" id="${activity.id}">
      <span class="shorter-text">${activity.title}</span>
    </li>`;
  }

  goToClickedActivity(handler, moveToActivitiesMenu) {
    const suggestionOutput = document.querySelector(
      ".header__output-suggestion",
    );

    suggestionOutput.addEventListener("click", (e) => {
      const selectedActivity = e.target.closest(".suggestion-item");
      if (!selectedActivity) return;

      this._searchEl.value = "";
      moveToActivitiesMenu();

      handler(selectedActivity.id);
    });
  }
}

export default new SearchView();
