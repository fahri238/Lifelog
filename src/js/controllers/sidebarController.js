import sidebarView from "../views/sidebarView";
import { getActivityData } from "../model/state";
import activitiesView from "../views/activitiesView";

export const setFocusMenuController = () => {
  sidebarView.setFocusMenu((isActivitiesMenu) => {
    if (!isActivitiesMenu) return;
    // reset render when activities menu get focused
    activitiesView.detailDefaultValue();
    activitiesView.setFocusCategory("all");
    activitiesView.removeActivityList();
    const activityData = getActivityData() ? getActivityData() : [];
    activityData.forEach((activity) =>
      activitiesView.renderActivityList(activity),
    );
  });
};
