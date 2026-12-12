class SearchView {
  searchHandler(activities) {
    const searchEl = document.querySelectorAll(".header__search-bar")[0];

    // searchEl.forEach((el) => console.log(el));
    searchEl.addEventListener("input", (e) => {
      const keyword = e.target.value.toLowerCase();
      const suggestionOutput = document.querySelector(
        ".header__output-suggestion",
      );

      const output = activities.filter((activity) =>
        activity.title.toLowerCase().includes(keyword),
      );

      suggestionOutput.classList.remove("hidden");
      
      suggestionOutput.replaceChildren();
      output.forEach(activity => {
        suggestionOutput.insertAdjacentHTML("afterbegin", this.itemMarkup(activity));
      });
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
