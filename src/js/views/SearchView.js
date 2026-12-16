class SearchView {
  _searchEls = document.querySelectorAll(".header__search-container");
  _searchEl;

  searchHandler(activities, submitHandler) {
    const suggestionEls = document.querySelectorAll(
      ".header__output-suggestion",
    );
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

        suggestionEls.forEach((suggestionOutput) => {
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
        suggestionEls.forEach((suggestionOutput) => {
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

  _getSearchEl(handler) {
    const searchElAll = document.querySelectorAll(".header__search-container");
    searchElAll.forEach((el) =>
      el.addEventListener("input", () => {
        handler(el.classList.contains("search-dashboard-menu"));
      }),
    );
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

      console.log(this._searchEl);
      this._searchEl.value = "";
      moveToActivitiesMenu();

      handler(selectedActivity.id);
    });
  }
}

export default new SearchView();
