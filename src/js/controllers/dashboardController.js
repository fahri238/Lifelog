import dashboardView from "../views/DashboardView";
import { getActivityData, state } from "../model/state";
import activitiesView from "../views/activitiesView";
import { alphabetSorting, defaultSorting } from "../model/activityManager";
import { getIcon } from "../helpers/weatherIconMapper";
import { getNewestActivity } from "../model/dashboardModel";
import {
  getLastWeek,
  productivityTodayModel,
  statusActivityWeek,
  topCategoryModel,
  totalActivityLastWeek,
  totalActivityThisWeek,
  totalLastTwoWeek,
  weatherStatusModel,
} from "../model/dashboardModel";
import sidebarView from "../views/sidebarView";
import { getTimeFormatToggle } from "../model/settingsModel";
const activityData = state.activities;

const defaultDashboardController = () => {
  dashboardView.renderDefaultDashboard(getTimeFormatToggle());
};

const resetActivitiesMenu = () => {
  activitiesView.detailDefaultValue();
  activitiesView.setFocusCategory("all");
  activitiesView.removeActivityList();
  const activityData = getActivityData() ? getActivityData() : [];
  activityData.forEach((activity) =>
    activitiesView.renderActivityList(activity),
  );
};

// list of activities
const listOfActivityController = () => {
  dashboardView.renderActivityList(defaultSorting(activityData));
};

const sortingActivityList = () => {
  dashboardView.sortingListOfActivities(
    () => {
      const sortedAlphabet = alphabetSorting(activityData);
      dashboardView.renderActivityList(sortedAlphabet);
    },
    () => {
      const sortedAlphabet = defaultSorting(activityData);
      dashboardView.renderActivityList(sortedAlphabet);
    },
  );
};

const goToActivityController = () => {
  dashboardView.goToClickedActivity(
    (activityId) => {
      const selectedActivity = activityData.find((activity) => {
        return activity.id === Number(activityId);
      });
      resetActivitiesMenu();
      activitiesView.detailValue(selectedActivity);
    },
    () => sidebarView.moveToActivitiesMenu(),
  );
};

// handle newest activity
const newestController = () => {
  if (!getActivityData()) return;
  dashboardView.newestActivityView(
    () => {
      return getNewestActivity(activityData);
    },
    (id) => {
      const activity = activityData.find(
        (activity) => activity.id === Number(id),
      );

      resetActivitiesMenu();
      activitiesView.detailValue(activity);
    },
    () => sidebarView.moveToActivitiesMenu(),
  );
};

// top category
const topCategoryController = () => {
  if (!getActivityData()) return;
  const { categoryName, categoryTotal } = topCategoryModel();

  dashboardView.topCategoryViews(
    categoryName,
    categoryTotal,
    () => {
      const filteredCategory = [...activityData].filter(
        (activity) => activity.category === categoryName,
      );

      activitiesView.removeActivityList(activityData);
      filteredCategory.forEach((activity) =>
        activitiesView.renderActivityList(activity),
      );
    },
    () => {
      sidebarView.moveToActivitiesMenu();
      resetActivitiesMenu();
      activitiesView.setFocusCategory(categoryName);
    },
  );
};

// productivity time today
const productivityTodayController = () => {
  dashboardView.productyTime(productivityTodayModel, () => {
    resetActivitiesMenu();
    sidebarView.moveToActivitiesMenu();
  });
};

// total activity this week
const getWeekController = () => {
  dashboardView.totalActivityWeek(
    statusActivityWeek,
    totalActivityThisWeek,
    totalActivityLastWeek,
    () => sidebarView.moveToActivitiesMenu(),
  );
};

// weekly activity chart
const weeklyActivityCartController = () => {
  if (!getActivityData()) return;

  const weeklyActivity = getLastWeek().thisWeek.map((day) => day.length);

  const maximum = Math.max(...weeklyActivity);

  weeklyActivity.forEach((activitiesDay, index) => {
    dashboardView.weeklyActivityChart(activitiesDay, index, maximum);
  });

  weeklyActivity.forEach((activitiesDay, index) => {
    dashboardView.displayamount(activitiesDay, index);
  });
};

// handle summaries contents
const sumTotalActivities = () => {
  dashboardView.summaryTotalActivities((activities) => {
    activities = activityData.length;

    return activities;
  });
};

// activities differences (week)
const activitiesDifferencesController = () => {
  if (!totalLastTwoWeek()) return;
  const { totalThisWeek, totalLastWeek, totalLasTwotWeeks } =
    totalLastTwoWeek();

  const totalThisWeekPersen = `${(totalThisWeek * 100) / totalLasTwotWeeks}%`;

  const data = {
    thisActivityPersen: totalThisWeekPersen,
    totalThisWeek: totalThisWeek,
    totalLastWeek: totalLastWeek,
  };
  dashboardView.activitiesDifferencesView(data);
};

// activities this vs last week chart
const thisVsLastWeekActivityController = () => {
  if (!totalLastTwoWeek()) return;

  const { totalThisWeek, totalLastWeek, totalLasTwotWeeks } =
    totalLastTwoWeek();
  const maximum = totalLasTwotWeeks;

  const data = {
    totalTwoWeeks: `${(totalLasTwotWeeks * 100) / maximum}%`,

    thisWeekPersen: `${(totalThisWeek * 100) / maximum}%`,
    thisWeekTotal: totalThisWeek,

    lastWeekPersen: `${(totalLastWeek * 100) / maximum}%`,
    lastWeekTotal: totalLastWeek,
  };

  dashboardView.thisVsLastActivityView(data);
};

// weather status
const weatherStatusController = async () => {
  try {
    const { isDay, code, temp, condition } = await weatherStatusModel();

    // const weatherIcon = getIcon(code, isDay);
    const weatherIcon = getIcon(code, isDay);

    dashboardView.weatherStatusView(Math.trunc(temp), condition, weatherIcon);
  } catch (error) {
    console.error(error);
  }
};

export const init = () => {
  if (!getActivityData()) {
    defaultDashboardController();
    return;
  }

  // list of activities
  listOfActivityController();
  sortingActivityList();
  goToActivityController();

  // top category
  topCategoryController();

  // newest activity
  newestController();

  // productivity time today
  productivityTodayController();

  // activities this week
  getWeekController();

  // weekly activity chart
  weeklyActivityCartController();

  // SUMMARIES CONTENTS
  // total activity (all time)
  sumTotalActivities();

  // activities differences (week)
  activitiesDifferencesController();

  // weather status
  weatherStatusController();

  // activities this vs lat week chart
  thisVsLastWeekActivityController();
};
