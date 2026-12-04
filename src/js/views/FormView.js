import { getIdActivity, getTimeNow, to24HourFormat } from "../helpers/format";
import * as activityManager from "../model/activityManager";
import { succesMessage } from "../helpers/utils";

export default class FormView {
  _inputTitle;
  _inputCategory;
  _inputDate;
  _inputDescription;
  _formInput;
  _formActionBtn;
  _currentActivity;

  _inputStartTime;
  _inputEndTime;

  _inputStartHour;
  _inputStartMinute;

  _inputEndHour;
  _inputEndMinute;

  _startPeriod;
  _endPeriod;

  formData(handlerSaveData) {
    this._formInput.addEventListener("submit", (e) => {
      e.preventDefault();

      // formatted time value
      const inputStartTime = `${to24HourFormat(this._inputStartHour.value, this._startPeriod.value)} : ${this._inputStartMinute.value}`;
      const inputEndTime = `${to24HourFormat(this._inputEndHour.value, this._endPeriod.value)} : ${this._inputEndMinute.value}`; // form Data submit

      const formData = {
        id: getIdActivity(),
        title: this._inputTitle.value,
        category: this._inputCategory.value,
        date: this._inputDate.value,
        startTime: inputStartTime,
        endTime: inputEndTime,
        description: this._inputDescription.value,
        duration: activityManager.countTimeDifference(
          inputStartTime,
          inputEndTime,
        ),
        createdAt: getTimeNow(),
      };

      handlerSaveData(formData);
      succesMessage("Activity has been added!");
    });
  }

  resetForm() {
    this._formInput.addEventListener("submit", (e) => {
      this._formInput.reset();
    });
  }
}
