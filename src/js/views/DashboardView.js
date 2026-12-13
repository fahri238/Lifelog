import { formattedCreatedAt } from "../helpers/format";
import sidebarView, * as SideBar from "./sidebarView";

class DashboardViews {
  // list of activities
  _activityListContainer = document.querySelector(".activities-list");
  _activityMenu = document.getElementById("activity-menu");
  _activityContent = document.getElementById("activities");
  _sortBtn = document.querySelectorAll(".activities__sort");
  _activitiesEl = document.querySelectorAll(".activity");
  _selectedSort = document.getElementById("ascending-sort");
  _selectedDefaultSorting = document.getElementById("default-sort");

  // move to activity detail

  // category list el
  _btnCategory = document.querySelectorAll(".btn-category");
  _allCategory = document.querySelectorAll(".btn-category")[0];
  _workCategory = document.querySelectorAll(".btn-category")[1];
  _studyCategory = document.querySelectorAll(".btn-category")[2];
  _exerciseCategory = document.querySelectorAll(".btn-category")[3];
  _socialCategory = document.querySelectorAll(".btn-category")[4];
  _hobbyCategory = document.querySelectorAll(".btn-category")[5];

  // newest activity
  _newestCardContainer = document.querySelectorAll(".card")[0];
  _newestTitle = document.querySelector(".newest__title");
  _newestCategory = document.querySelectorAll(".newest__detail")[0];
  _newestDuration = document.querySelectorAll(".newest__detail")[1];
  _cardFooter = document.querySelector(".card-footer");

  // total activity this week
  _activitiesThisWeekTotal = document.querySelectorAll(".card__description")[1];
  _activitiesLastWeekTotal = document.querySelector(".total-last-week");
  _countStatusTotal = document.querySelector(".count-status");
  _totalActivityWeekContainer = document.querySelectorAll(".card")[1];

  // top category
  _topCategoryContainer = document.querySelectorAll(".card")[3];
  _categoryName = document.querySelector(".category-name");
  _totalCategory = document.querySelector(".total-category");
  _topCategoryDescription = document.querySelectorAll(".card__description")[3];

  // weekly activities chart
  _weeklyBars = document.querySelectorAll(".bar");

  // producty time today
  _productyTimeCardContainer = document.querySelectorAll(".card")[2];
  _cardDescription = document.querySelectorAll(".card__description")[2];

  // summaries contents
  _summTotalActivities = document.querySelector(".summary__total-activities");

  // donut chart
  _donutChart = document.querySelector(".summary__donut-chart");

  // bar chart summaries weeks
  _thisWeekBar = document.querySelectorAll(".chart-progress")[0];
  _thisWeekTotal = document.querySelectorAll(".label-total")[0];

  _lastWeekBar = document.querySelectorAll(".chart-progress")[1];
  _lastWeekTotal = document.querySelectorAll(".label-total")[1];

  // HANDLE LIST OF ACTIVITY
  renderActivityList(activities) {
    activities.forEach((activity) => {
      const listActivityMarkup = `
        <li class="activity" id=${activity.id}>
          <span class="shorter-text">${activity.title}</span>
        </li>

    `;

      this._activityListContainer.insertAdjacentHTML(
        "afterbegin",
        listActivityMarkup,
      );
    });
  }

  goToClickedActivity(handler, moveToActivitiesMenu) {
    this._activityListContainer.addEventListener("click", (e) => {
      const selectedActivity = e.target.closest(".activity");
      if (!selectedActivity) return;

      moveToActivitiesMenu();

      handler(selectedActivity.id);
    });
  }

  sortingListOfActivities(handlerAscending, handleDefaultSorting) {
    this._sortBtn.forEach((btnEl) => {
      btnEl.addEventListener("click", (e) => {
        this._sortBtn.forEach((btn) => btn.classList.toggle("hidden"));

        const element = this._activityListContainer;

        while (element.firstChild) {
          element.removeChild(element.firstChild);
        }

        if (!this._selectedSort.classList.contains("hidden")) {
          return handlerAscending();
        }

        if (!this._selectedDefaultSorting.classList.contains("hidden")) {
          return handleDefaultSorting();
        }
      });
    });
  }

  // HANDLE NEWEST ACTIVITY
  newestActivityView(handlerActivity, handleGoto, moveToActivitiesMenu) {
    this._newestCardContainer.id = handlerActivity().id;
    this._newestTitle.textContent = handlerActivity().title;
    this._newestCategory.textContent = `Category: ${handlerActivity().category}`;
    this._newestDuration.textContent = `Duration: ${handlerActivity().duration}`;
    this._cardFooter.textContent = formattedCreatedAt(
      handlerActivity().createdAt,
    );

    handlerActivity();

    this._newestCardContainer.addEventListener("click", (e) => {
      if (!this._newestCardContainer) return;

      moveToActivitiesMenu();

      handleGoto(this._newestCardContainer.id);
    });
  }

  renderCategoryNewest(category) {
    this._newestCategory.textContent = `Category: ${category}`;
  }

  // HANDLE TOP CATEGORY
  topCategoryViews(nameCategory, totalCategory, handler) {
    this._totalCategory.textContent = totalCategory;
    this._categoryName.textContent = nameCategory;
    this._topCategoryDescription.innerHTML = `Goes to <span class="category-name"> ${nameCategory} </span>`;

    this._topCategoryContainer.addEventListener("click", (e) => {
      const test = [...this._btnCategory].find(
        (activity) => activity.textContent.toLowerCase() === nameCategory,
      );
      this._moveToActivitiesMenu(
        document.querySelector(`.${nameCategory}-category`),
      );

      handler();
    });
  }

  renderTopCategory(categoryName) {
    this._categoryName.textContent = categoryName;
  }

  // HANDLE PRODUCTIVE TIME TODAY
  productyTime(handler, moveToActivitiesMenu) {
    this._cardDescription.textContent = handler();

    this._productyTimeCardContainer.addEventListener("click", () => {
      moveToActivitiesMenu();
    });
  }

  // HANDLE TOTAL ACTIVITY THIS WEEK
  totalActivityWeek(
    statusActivityThisWeek,
    totalActivityThisWeek,
    totalActivityLastWeek,
    moveToActivitiesMenu
  ) {
    this._activitiesThisWeekTotal.textContent = totalActivityThisWeek();
    this._activitiesLastWeekTotal.textContent = totalActivityLastWeek();
    this._countStatusTotal.textContent = statusActivityThisWeek();

    this._totalActivityWeekContainer.addEventListener("click", () =>
      moveToActivitiesMenu(),
    );
  }

  weeklyActivityChart(activitiesDay, index, maximum) {
    const minimumBarHeigth = 0.5;
    const activitiesDayFormat =
      ((!activitiesDay ? minimumBarHeigth : activitiesDay) / maximum) * 100;

    return (this._weeklyBars[index].style.height = `${activitiesDayFormat}%`);
  }

  displayamount(actvitiesDay, index) {
    const toolTip = document.getElementById("tooltip");

    this._weeklyBars[index].addEventListener("mouseenter", (e) => {
      toolTip.textContent = actvitiesDay;
      toolTip.classList.remove("hidden");
    });

    this._weeklyBars[index].addEventListener("mousemove", (e) => {
      toolTip.style.left = e.pageX + 6 + "px";
      toolTip.style.top = e.pageY + -10 + "px";
    });

    this._weeklyBars[index].addEventListener("mouseleave", (e) => {
      toolTip.classList.add("hidden");
    });
  }

  // summaries contents
  summaryTotalActivities(activitiesHandler) {
    this._summTotalActivities.textContent = activitiesHandler();
  }

  // activities differences (week)
  activitiesDifferencesView(data) {
    const tooltipTotals = document.getElementById("tooltip-donut-chart");
    const totalThisWeek = document.getElementById("this-week-donut");
    const totalLastWeek = document.getElementById("last-week-donut");

    this._donutChart.style.setProperty(
      "--persen",
      `${data.thisActivityPersen}`,
    );

    this._donutChart.addEventListener("mouseenter", (e) => {
      totalThisWeek.textContent = `this week: ${data.totalThisWeek}`;
      totalLastWeek.textContent = `last week: ${data.totalLastWeek}`;
      tooltipTotals.classList.remove("hidden");
    });

    this._donutChart.addEventListener("mousemove", (e) => {
      tooltipTotals.style.left = e.pageX + 5 + "px";
      tooltipTotals.style.top = e.pageY + -25 + "px";
    });

    this._donutChart.addEventListener("mouseleave", (e) => {
      tooltipTotals.classList.add("hidden");
    });
  }

  // activities this vs last week chart
  thisVsLastActivityView(data) {
    const weeksBarContainer = document.querySelectorAll(".summary__bar-week");

    weeksBarContainer.forEach((container) => {
      container.style.width = data.totalTwoWeeks;
    });

    this._thisWeekBar.style.width = data.thisWeekPersen;
    this._thisWeekTotal.textContent = data.thisWeekTotal;

    this._lastWeekBar.style.width = data.lastWeekPersen;
    this._lastWeekTotal.textContent = data.lastWeekTotal;
  }

  // move to activities menu
  // default value = category all
  _moveToActivitiesMenu(
    categoryFocus = document.querySelector(".all-category"),
  ) {
    sidebarView.menusEl.forEach((menu) => menu.classList.remove("menu__focus"));
    this._activityMenu.classList.add("menu__focus");

    const dashboardIcon = document.querySelector(".bi-grid-1x2-fill");
    const activitiesIcon = document.querySelector(".bi-clipboard");
    dashboardIcon.classList.replace("bi-grid-1x2-fill", "bi-grid-1x2");
    activitiesIcon.classList.replace("bi-clipboard", "bi-clipboard-fill");

    sidebarView.contentsEl.forEach((content) =>
      content.classList.add("hidden"),
    );
    this._activityContent.classList.remove("hidden");

    this._btnCategory.forEach((btn) =>
      btn.classList.remove("btn-category-focus"),
    );
    categoryFocus.classList.add("btn-category-focus");
  }

  weatherStatusView(temp, condition, weatherIcon) {
    const weatherIconEl = document.querySelector(".weather-icon");
    const weatherTemp = document.querySelector(".weather-status");
    const weatherToday = document.querySelector(".weather-today");

    // change the icon
    const currentIcon = [...weatherIconEl.classList].at(-1);
    weatherIconEl.classList.remove(currentIcon);
    weatherIconEl.classList.add(weatherIcon);

    // change the temperature and the condition description
    weatherTemp.textContent = `${temp}°`;
    weatherToday.textContent = condition;
  }

  // DEFAULT VALUE
  renderDefaultDashboard() {
    // list of activities
    this._activityListContainer.replaceChildren();

    // newest activity
    this._newestTitle.textContent = "Your Activity";
    this._newestCategory.textContent = "Category: -";
    this._newestDuration.textContent = "Duration: 00h 00m";
    this._cardFooter.textContent = "Month 00, Year, 00:00";

    // total activity this week
    this._activitiesThisWeekTotal.textContent = "00";
    console.log(this._activitiesThisWeekTotal)
    this._activitiesLastWeekTotal.textContent = "00";
    const countStatusContainer = document.querySelector(".card__total-calc");
    countStatusContainer.innerHTML = `<span class="count-status">No</span> <br />Activity <br />Yet`;

    // producty time today
    this._cardDescription.textContent = "00h 00m";

    // top category
    this._categoryName.textContent;
    this._topCategoryDescription.innerHTML = `No top<span class="category-name"> Category </span> <br>yet`;
    const categoryName = document.querySelector(".category-name");
    categoryName.style.textTransform = "lowercase";
    this._totalCategory.textContent = "-";

    // weekly activities chart
    this._weeklyBars.forEach((bar) => (bar.style.height = "10%"));

    // total activities (all) summaries
    this._summTotalActivities.textContent = "0";

    // donut chart
    this._summTotalActivities.textContent = "0";
    this._donutChart.style.setProperty("--persen", "0%");

    // bar chart summaries weeks
    this._thisWeekBar.style.width = "0%";
    this._thisWeekTotal.textContent = "0";

    this._lastWeekBar.style.width = "0%";
    this._lastWeekTotal.textContent = "0";
  }
}

export default new DashboardViews();
