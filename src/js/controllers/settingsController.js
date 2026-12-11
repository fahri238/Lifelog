import { topCategoryModel } from "../model/dashboardModel";
import { getNewestActivity } from "../model/dashboardModel";
import {
  deleteCategoryModel,
  deleteDataModel,
  editCategoryModel,
  getThemeToggle,
  getTimeFormatToggle,
  getUserProfile,
  initialCategoryModel,
  initialTheme,
  initialTimeFormat,
  setTheme,
  setTimeFormatInput,
  userProfileModel,
} from "../model/settingsModel";
import { addCategoryModel } from "../model/settingsModel";
import { getActivityData, getCategories } from "../model/state";
import activitiesView from "../views/activitiesView";
import addActivityView from "../views/addActivityView";
import { renderSelectInputCategory } from "../views/components/selectInputCategory";
import DashboardView from "../views/DashboardView";
import SettingView from "../views/SettingView";

const initialValues = () => {
  initialCategoryModel();
  initialTheme();
  initialTimeFormat();
  refreshHourFormat();
};

// USER PROFILE
const userSettingController = () => {
  SettingView.inputUserProfile((username, role) => {
    userProfileModel(username, role);
  });

  const { username, role } = getUserProfile();
  SettingView.userSettingView(username, role);
};

// MANAGE CATEGORIES
// refresh render categories inside multiple menus (setting, activities, addactivities & dashboard)
const refreshCategories = () => {
  const categories = getCategories().map((item) => item.category);
  const lastActivityCategory = getNewestActivity(getActivityData()).category;
  const { categoryName, _ } = topCategoryModel();

  // Activities & Add Activities Menu
  renderSelectInputCategory(categories);
  activitiesView.renderCategoryTab([...categories].reverse());

  // Dashboard Menu
  DashboardView.renderCategoryNewest(lastActivityCategory);
  DashboardView.renderTopCategory(categoryName);

  // Activities Menu
  activitiesView.removeActivityList();
  getActivityData().forEach((activity) => {
    activitiesView.renderActivityList(activity);
  });
  activitiesView.categories(getActivityData());

  // Setting Menu
  SettingView.removeCategory();
  getCategories().forEach((category) => SettingView.renderCategory(category));
};

const addCategoryController = () => {
  getCategories().forEach((category) => SettingView.renderCategory(category));

  SettingView.addCategoryView((newCategory, badgeColor) => {
    addCategoryModel(newCategory, badgeColor);
    refreshCategories();
  });
};

const editCategoryController = () => {
  SettingView.editCategoryView((editedCategoryObj) => {
    const { selectedCategory, editedCategory } = editedCategoryObj;
    editCategoryModel(selectedCategory, editedCategory);

    refreshCategories();
  });
};

const deleteCategoryController = () => {
  SettingView.deleteCategoryView((category) => {
    deleteCategoryModel(category);

    refreshCategories();
  });
};

// APP PREFERENCES
// Theme (Light / Dark Mode)
const themeController = () => {
  SettingView.initialTheme(getThemeToggle());

  SettingView.setThemeToggle((isDarkMode) => {
    setTheme(isDarkMode);
  });
};

// Time Format
const timeFormatController = () => {
  SettingView.initialTimeFormatView(getTimeFormatToggle());

  SettingView.setTimeFormat((is24HourFormat) => {
    setTimeFormatInput(is24HourFormat);
    refreshHourFormat();
  });

  addActivityView.timeInput(getTimeFormatToggle());
};

const refreshHourFormat = () => {
  addActivityView.renderHourMinInput(getTimeFormatToggle());
  addActivityView.timeInput(getTimeFormatToggle());
};

// DATA MANAGEMENT

// Export Data (Activities)
const exportDataController = () => {
  SettingView.exportDataView(getActivityData());
};

// Delete Data (Activities & Category)
const deleteDataController = () => {
  SettingView.deleteDataView(() => {
    deleteDataModel();
    initialCategoryModel();

    refreshCategories();
  });
};

export const init = () => {
  initialValues();
  userSettingController();
  addCategoryController();
  editCategoryController();
  deleteCategoryController();
  timeFormatController();
  themeController();
  exportDataController();
  deleteDataController();
};
