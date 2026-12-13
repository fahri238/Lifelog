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
      activitiesView.detailValue(selectedActivity);
    },
    () => {
      console.log("test");
      sidebarView.moveToActivitiesMenu();
    },
  );
};

export const init = () => {
  handlerSearchController();
  handlerGoToActivty();
};
