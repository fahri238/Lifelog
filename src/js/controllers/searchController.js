import { outputModel } from "../model/searchModel";
import { getActivityData } from "../model/state";
import activitiesView from "../views/activitiesView";
import SearchView from "../views/SearchView";
import sidebarView from "../views/sidebarView";

const resetActivitiesMenu = (activity) => {
  activitiesView.detailDefaultValue();
  activitiesView.setFocusCategory("all");
  activitiesView.removeActivityList();
  const activityData = activity || [];
  activitiesView.renderActivityList(activityData);
};

const handlerSearchController = () => {
  SearchView.searchHandler(
    (keyword) => {
      return outputModel(keyword);
    },
    (output) => {
      sidebarView.moveToActivitiesMenu();
      resetActivitiesMenu();

      activitiesView.removeActivityList();
      if (output.length === 0) {
        activitiesView.renderEmptyActivities();
        return;
      }

      if (output.length === 1) {
        activitiesView.detailValue(output[0]);
      }
      output.forEach((activity) => activitiesView.renderActivityList(activity));
    },
  );
};

const handlerGoToActivity = () => {
  SearchView.goToClickedActivity((activityId) => {
    const selectedActivity = getActivityData().find(
      (activity) => activity.id === Number(activityId),
    );

    resetActivitiesMenu(selectedActivity);

    sidebarView.moveToActivitiesMenu();
    activitiesView.detailValue(selectedActivity);
  });
};

export const init = () => {
  handlerSearchController();
  handlerGoToActivity();
  SearchView.keyDownSearch();
};
