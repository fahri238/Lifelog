class SearchView {
  _searchEls = document.querySelectorAll(".header__search-container");
  _suggestionEls = document.querySelectorAll(".header__output-suggestion");

  _searchEl;

  searchHandler(activities, submitHandler) {
    const formSearchBars = document.querySelectorAll(
      ".header__search-container",
    );
    let output = [];

    // handle input and suggestion output
    formSearchBars.forEach((searchBar) => {
      searchBar.addEventListener("input", (e) => {
        this._searchEl = e.target.closest(".header__search-bar");

        const keyword = e.target.value.toLowerCase();
        output = activities.filter((activity) =>
          activity.title.toLowerCase().includes(keyword),
        );

        this._suggestionEls.forEach((suggestionOutput) => {
          suggestionOutput.classList.remove("hidden");

          suggestionOutput.replaceChildren();

          output.slice(0, 5).forEach((activity) => {
            suggestionOutput.insertAdjacentHTML(
              "afterbegin",
              this._itemMarkup(activity),
            );
          });
        });

        this._searchEl.style.borderRadius =
          output.length === 0
            ? "var(--border-radius-default)"
            : "var(--border-radius-default) var(--border-radius-default) 0 0";
      });
    });

    // remove suggestion output if user click anywhere but search bar
    document.addEventListener("click", (e) => {
      if (!this._searchEl) return;
      const selectedEl = Boolean(e.target.closest(".header__search-bar"));

      if (!selectedEl) {
        this._suggestionEls.forEach((suggestionOutput) => {
          suggestionOutput.classList.add("hidden");
        });
        this._searchEl.style.borderRadius = "var(--border-radius-default)";
      }
    });

    // handle click search button (submit search)
    formSearchBars.forEach((searchBar) => {
      searchBar.addEventListener("submit", (e) => {
        e.preventDefault();
        this._searchEl.value = "";
        submitHandler(output);
      });
    });
  }

  _itemMarkup(activity) {
    return `
    <li class="suggestion-item" id="${activity.id}">
      <span class="shorter-text">${activity.title}</span>
    </li>`;
  }

  // goToClickedActivity(handler, moveToActivitiesMenu) {
  goToClickedActivity(handler) {
    this._suggestionEls.forEach((suggestionOutput) => {
      suggestionOutput.addEventListener("click", (e) => {
        const selectedActivity = e.target.closest(".suggestion-item");
        if (!selectedActivity) return;

        this._searchEl.value = "";

        handler(selectedActivity.id);
      });
    });
  }
}

export default new SearchView();
