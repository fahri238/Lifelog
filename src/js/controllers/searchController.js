import { getActivityData } from "../model/state";
import activitiesView from "../views/activitiesView";
import SearchView from "../views/SearchView";
import sidebarView from "../views/sidebarView";

const resetActivtiesMenu = () => {
  activitiesView.detailDefaultValue();
  activitiesView.setFocusCategory("all");
  activitiesView.removeActivityList();
  const activityData = getActivityData() ? getActivityData() : [];
  activityData.forEach((activity) =>
    activitiesView.renderActivityList(activity),
  );
};

const handlerSearchController = () => {
  SearchView.searchHandler(getActivityData(), (output) => {
    sidebarView.moveToActivitiesMenu();
    console.log(output);
    resetActivtiesMenu();

    activitiesView.removeActivityList();
    output.forEach((activity) => activitiesView.renderActivityList(activity));
    if (output.length === 0) {
      activitiesView.renderEmptyActivities();
    }
  });
};

const handlerGoToActivty = () => {
  SearchView.goToClickedActivity(
    (activtyId) => {
      const selectedActivity = getActivityData().find(
        (activity) => activity.id === Number(activtyId),
      );

      resetActivtiesMenu();

      activitiesView.detailValue(selectedActivity);
    },
    () => {
      sidebarView.moveToActivitiesMenu();
    },
  );
};

export const init = () => {
  handlerSearchController();
  handlerGoToActivty();
};
