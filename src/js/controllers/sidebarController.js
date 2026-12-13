import sidebarView from "../views/sidebarView";
import { state } from "../model/state";
import activitiesView from "../views/activitiesView";

export const setFocusMenuController =  () => {
  sidebarView.setFocusMenu(() => {
    activitiesView.detailDefaultValue();
  });
};
