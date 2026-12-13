import { getActivityData } from "../model/state";
import activitiesView from "../views/activitiesView";
import SearchView from "../views/SearchView";
import sidebarView from "../views/sidebarView";

const handlerSearchController = () => {
  SearchView.searchHandler(getActivityData());
};

const handlerGoToActivty = () => {
  SearchView.goToClickedActivity(
    (activtyId) => {
      const selectedActivity = getActivityData().find(
        (activity) => activity.id === Number(activtyId),
      );

      activitiesView.detailDefaultValue();
      activitiesView.setFocusCategory("all");
      activitiesView.removeActivityList();
      const activityData = getActivityData() ? getActivityData() : [];
      activityData.forEach((activity) =>
        activitiesView.renderActivityList(activity),
      );
      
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
