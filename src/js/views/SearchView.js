class SearchView {
  searchHandler(activities) {
    const searchEl = document.querySelectorAll(".header__search-bar")[0];
    const suggestionOutput = document.querySelector(
      ".header__output-suggestion",
    );

    // searchEl.forEach((el) => console.log(el));
    searchEl.addEventListener("input", (e) => {
      const keyword = e.target.value.toLowerCase();

      const output = activities.filter((activity) =>
        activity.title.toLowerCase().includes(keyword),
      );

      suggestionOutput.classList.remove("hidden");

      searchEl.style.borderRadius =
        "var(--border-radius-default) var(--border-radius-default) 0 0";

      suggestionOutput.replaceChildren();
      output.forEach((activity) => {
        suggestionOutput.insertAdjacentHTML(
          "afterbegin",
          this.itemMarkup(activity),
        );
      });
    });

    document.addEventListener("click", (e) => {
      const selectedEl = Boolean(e.target.closest(".header__search-bar"));

      if (!selectedEl) {
        suggestionOutput.classList.add("hidden");
        searchEl.style.borderRadius = "var(--border-radius-default)";
      }
    });
  }

  outputMarkup(activity) {
    return `<li class="activity" id="${activity.id}">
      <span class="shorter-text">${activity.title}</span>
    </li>`;
  }

  itemMarkup(activity) {
    return `
    <li class="suggestion-item" id="${activity.id}">
      <span class="shorter-text">${activity.title}</span>
    </li>`;
  }
}

export default new SearchView();
