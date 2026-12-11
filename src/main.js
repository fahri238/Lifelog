import "../style.css";
import * as sidebarController from "./js/controllers/sidebarController";
import * as addActivityController from "./js/controllers/addActivityController";
import * as activitiesController from "./js/controllers/activitiesController";
import * as sortingController from "./js/controllers/sortingController";
import * as dashboardController from "./js/controllers/dashboardController";
import * as settingController from "./js/controllers/settingsController";
import * as searchController  from "./js/controllers/searchController";

document.addEventListener("DOMContentLoaded", () => {
  // SIDEBAR
  sidebarController.setFocusMenuController();

  // SETTINGS MENU
  settingController.init();

  // DASHBOARD MENU
  dashboardController.init();
  
  // ADD ACTIVITY MENU
  addActivityController.init();

  // ACTIVTIES MENU
  activitiesController.init();

  // sorting
  sortingController.sortingDefaultController();

  // search
  searchController.handlerSearchController();
});
