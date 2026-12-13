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
    resetActivtiesMenu();

    activitiesView.removeActivityList();
    if (output.length === 0) {
      activitiesView.renderEmptyActivities();
      return;
    }

    if (output.length === 1) {
      activitiesView.detailValue(output[0]);
    }
    output.forEach((activity) => activitiesView.renderActivityList(activity));
  });
};

const handlerGoToActivty = () => {
  SearchView.goToClickedActivity(
    (activtyId) => {
      const selectedActivity = getActivityData().find(
        (activity) => activity.id === Number(activtyId),
      );

      resetActivtiesMenu();
      console.log("button output :", selectedActivity);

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
