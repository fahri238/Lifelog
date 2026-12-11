class SearchView {
  searchHandler(activities) {
    const searchEl = document.querySelectorAll(".header__search-bar")[0];

    // searchEl.forEach((el) => console.log(el));
    searchEl.addEventListener("input", (e) => {
      const keyword = e.target.value.toLowerCase();
      const output = activities.filter((activity) =>
        activity.title.toLowerCase().includes(keyword),
      );
      console.log(output);
    });
  }

  outputMarkup(activity) {
    return `<li class="activity" id="${activity.id}">
      <span class="shorter-text">${activity.title}</span>
    </li>`;
  }
}

export default new SearchView();
