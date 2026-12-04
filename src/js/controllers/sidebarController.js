import sidebarView from "../views/sidebarView";
import { state } from "../model/state";
import activitiesView from "../views/activitiesView";

export const setFocusMenuController = function () {
  sidebarView.setFocusMenu(() => {
    activitiesView.detailDefaultValue();
  });
};
