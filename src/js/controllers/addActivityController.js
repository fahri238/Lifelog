import addActivityView from "../views/addActivityView";
import * as activityManager from "../model/activityManager";
import activitiesView from "../views/activitiesView";
import { saveDataForm } from "../model/state";

const livePreviewController = () => {
  addActivityView.renderLivePreview(activityManager.countTimeDifference);
};

const addActivityController = () => {
  addActivityView.formData((data) => {
    activityManager.countTimeDifference;
    saveDataForm(data);

    activitiesView.renderActivityList(data);
    activitiesView.detailValue(data);

    const updateData = activityManager.processdailyCounter();
    addActivityView.renderDailyGoal(
      updateData.currentCount,
      updateData.stateDailyGoal,
    );
  });

  addActivityView.resetForm();
};

const timeInputController = () => {
  addActivityView.timeInput();
};

export const init = () => {
  timeInputController();
  livePreviewController();
  addActivityController();
};
