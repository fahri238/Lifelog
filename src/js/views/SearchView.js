class SearchView {
  _searchEls = document.querySelectorAll(".header__search-container");
  _suggestionEls = document.querySelectorAll(".header__output-suggestion");
  _formSearchBars = document.querySelectorAll(".header__search-container");
  _searchEl;
  _output;
  _activityIndex;

  searchHandler(outputHandler, submitHandler) {
    // handle input and suggestion output
    this._handleSuggestionOutputs(outputHandler);

    // remove suggestion output if user click anywhere but search bar
    this._removeSuggestion();

    // handle click search button (submit search)
    this._submitSearchActivities(submitHandler);
  }

  _handleSuggestionOutputs(outputHandler) {
    this._formSearchBars.forEach((searchBar) => {
      searchBar.addEventListener("input", (e) => {
        this._searchEl = searchBar.querySelector(".header__search-bar");
        const keyword = e.target.value.toLowerCase();
        this._output = outputHandler(keyword);
        this._activityIndex = -1;

        const suggestionOutput = searchBar.querySelector(
          ".header__output-suggestion",
        );

        suggestionOutput.classList.remove("hidden");

        suggestionOutput.replaceChildren();

        const item = this._output
          .slice(-5)
          .map((activity) => this._itemMarkup(activity));
        suggestionOutput.append(...item);

        this._searchEl.style.borderRadius =
          this._output.length === 0
            ? "var(--border-radius-default)"
            : "var(--border-radius-default) var(--border-radius-default) 0 0";

        if (!this._searchEl.dataset.keydownReady) {
          this.keyDownSearch(this._searchEl);
          this._searchEl.dataset.keydownReady = "true";
        }
      });
    });
  }

  _removeSuggestion() {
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
  }

  _submitSearchActivities(submitHandler) {
    this._formSearchBars.forEach((searchBar) => {
      searchBar.addEventListener("submit", (e) => {
        e.preventDefault();
        this._searchEl.value = "";
        submitHandler(this._output);
      });
    });
  }

  _itemMarkup(activity) {
    const li = document.createElement("li");
    li.className = "suggestion-item";
    li.dataset.id = activity.id;

    const span = document.createElement("span");
    span.className = "shorter-text";
    span.textContent = activity.title;
    li.append(span);

    return li;
  }

  // goToClickedActivity(handler, moveToActivitiesMenu) {
  goToClickedActivity(handler) {
    this._suggestionEls.forEach((suggestionOutput) => {
      suggestionOutput.addEventListener("click", (e) => {
        const selectedActivity = e.target.closest(".suggestion-item");
        if (!selectedActivity) return;

        this._searchEl.value = "";

        handler(selectedActivity.dataset.id);
      });
    });
  }

  searchActive() {
    document.addEventListener("keydown", (e) => {
      const target =
        e.target.matches("input, textarea, select") ||
        e.target.isContentEditable;

      if (target) return;

      if (e.key === "k") {
        const searchBars = document.querySelectorAll(".header__search-bar");
        const searchActiveMenu = [...searchBars].filter((searchBar) =>
          searchBar.checkVisibility(),
        )[0];

        if (!searchActiveMenu) return;

        e.preventDefault();
        searchActiveMenu.focus();
      }

      if (e.key === "Control" || e.key === "Meta" || e.key === "Alt") return;
    });
  }

  keyDownSearch(searchBarEl) {
    const suggestionOutput = document.querySelector(
      ".header__output-suggestion",
    );

    this._activityIndex = -1;

    searchBarEl.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.target.value = "";
        suggestionOutput.classList.add("hidden");
        e.target.style.borderRadius = "var(--border-radius-default)";
        e.target.blur();
      }

      // const items = document.querySelectorAll(".suggestion-item");
      const items = searchBarEl
        .closest("form")
        .querySelectorAll(".suggestion-item");

      if (!items || items.length === 0) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        this._activityIndex = (this._activityIndex + 1) % items.length;
        this._activeItem(items);
      }

      if (e.key === "ArrowUp") {
        e.preventDefault();

        this._activityIndex =
          (this._activityIndex - 1 + items.length) % items.length;

        this._activeItem(items);
      }

      if (e.key === "Enter") {
        const activeEl = items[this._activityIndex];
        if (!activeEl) return;
        e.preventDefault();
        activeEl.click();
      }
    });
  }

  _activeItem(items) {
    items.forEach((item, index) =>
      item.classList.toggle("is-active", index === this._activityIndex),
    );
  }
}

export default new SearchView();
