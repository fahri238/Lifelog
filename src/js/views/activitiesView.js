import {
  format2DigitHourMin,
  formattedCreatedAt,
  formattedDate,
  tiemFormatConverter,
  to24HourFormat,
} from "../helpers/format.js";
import * as activityManager from "../model/activityManager.js";
import FormView from "./FormView.js";
import {
  errorMessage,
  showDeleteValidation,
  succesMessage,
  uppercaseAtFirst,
} from "../helpers/utils.js";

class ActivitiesViews extends FormView {
  _detailContainer = document.getElementById("detail-panel");
  _detailCategory = document.getElementById("detail-category");
  _detailTitle = document.getElementById("detail-title");
  _detailDate = document.getElementById("detail-date");
  _detailDuration = document.getElementById("detail-duration");
  _detailTimeSesstion = document.getElementById("detail-time-session");
  _detailCreatedAt = document.getElementById("detail-created-at");
  _detailNotes = document.getElementById("detail-notes");
  _editDetailBtn = document.getElementById("detail-edit-btn");

  _rowContainer = document.querySelector(".row-container");
  _btnEdit = document.querySelector(".btn-edit");
  _formEdit = document.querySelector(".form-panel__edit");
  _overlay = document.querySelector(".overlay-blur");
  _currentActivity;
  _editedData;
  _selectActivityId;
  constructor() {
    super();

    this._inputTitle = document.getElementById("activity-title-edit");
    this._inputCategory = document.getElementById("activity-category-edit");
    this._inputDate = document.getElementById("activity-date-edit");

    this._startPeriod = document.querySelector("#start-period-edit");
    this._endPeriod = document.querySelector("#end-period-edit");

    this._inputStartHour = document.querySelector("#start-hour-edit");
    this._inputStartMinute = document.querySelector("#start-minute-edit");
    this._startPeriod = document.querySelector("#start-period-edit");

    this._inputEndHour = document.querySelector("#end-hour-edit");
    this._inputEndMinute = document.querySelector("#end-minute-edit");
    this._endPeriod = document.querySelector("#end-period-edit");

    this._inputDescription = document.getElementById("activity-notes-edit");
    this._formInput = document.getElementById("edit-activity-form");
    this._formActionBtn = document.querySelector(".btn-form--close");
    this._editFormBtn = document.querySelector(".btn-form--edit");
  }

  detailValue(activity = null) {
    this._detailContainer.dataset.id = activity.id;
    this._detailCategory.textContent = this.generateLabelCategory(
      activity.category,
    );
    this._detailCategory.className = `badge-category ${this.generateColorBadge(activity.category)}`;
    this._detailTitle.textContent = activity.title;
    this._detailDate.textContent = formattedDate(activity.date);
    this._detailDuration.textContent = activity.duration;
    this._detailTimeSesstion.textContent = `${format2DigitHourMin(activity.startTime)} - ${format2DigitHourMin(activity.endTime)}`;
    this._detailNotes.textContent = activity.description;
    this._detailCreatedAt.textContent = formattedCreatedAt(activity.createdAt);
  }

  renderDetailActivity(activities) {
    const rowContainer = document.querySelector(".row-container");
    rowContainer.addEventListener("click", (e) => {
      const selectEl = e.target.closest(".list-row");
      if (!selectEl) return;

      const activityId = selectEl.dataset.id;
      const selectedActivity = activities.find(
        (activity) => activity.id === Number(activityId),
      );

      this.detailValue(selectedActivity);
    });
  }

  renderActivityList(activity) {
    this._rowContainer.insertAdjacentHTML(
      "afterbegin",
      this.activityMarkup(activity),
    );
  }

  removeActivityList() {
    this._rowContainer.replaceChildren();
  }

  renderEmptyActivities() {
    const emptyMarkup = `
    <li class="list-empty-state">
      <div class="empty-icon">
        <i class="bi bi-inbox"></i>
      </div>
      <h4 class="empty-title">No Activities Found</h4>
      <p class="empty-subtitle">
        There are no activities saved in this category yet.
      </p>
    </li>
    `;

    this._rowContainer.insertAdjacentHTML("afterbegin", emptyMarkup);
  }

  generateColorBadge(activityCategory) {
    const badgesClass = document.querySelectorAll(".badge-setting");

    const findEl = [...badgesClass].find(
      (element) =>
        element.textContent.toLowerCase().trim() === activityCategory,
    );

    const getClassBadge = findEl
      ? findEl.className.split(" ").at(1)
      : "badge--unknown";
    return getClassBadge;
  }

  generateLabelCategory(activityCategory) {
    const label =
      this.generateColorBadge(activityCategory) === "badge--unknown"
        ? "-unknown"
        : activityCategory;

    return label;
  }

  activityMarkup(activiy) {
    if (!activiy) return;
    this.generateLabelCategory(activiy.category);
    return `
    <li class="list-row" data-id="${activiy.id}">
      <div class="row-info">
        <h4 class="shorter-text">${activiy.title}</h4> 
        <span class="label ${this.generateColorBadge(activiy.category)}">${this.generateLabelCategory(activiy.category)}</span>
      </div>
      <div class="row-date">
        <i class="bi bi-calendar3"></i>
        <p>${activiy.date}</p>
      </div>
      <div class="row-duration">
        <i class="bi bi-clock"></i>
        <p>${activiy.duration}</p>
      </div>
      <div class="row-actions">
        <button class="btn-icon btn-edit " title="Edit">
          <i class="bi bi-pencil"></i>
        </button>
        <button class="btn-icon btn-delete" title="Delete">
          <i class="bi bi-trash"></i>
        </button>
      </div>
     </li>
    `;
  }

  // HANDLE EDIT FORM
  openEditActivites(activities) {
    [this._rowContainer, this._detailContainer].forEach((editBtn) => {
      editBtn.addEventListener("click", (e) => {
        let selectEl;

        editBtn === this._rowContainer
          ? (selectEl = e.target.closest(".btn-edit"))
          : (selectEl = e.target.closest(".btn-panel--primary"));

        if (!selectEl) return;

        selectEl === e.target.closest(".btn-edit")
          ? (this._selectActivityId = Number(
              e.target.closest(".list-row").dataset.id,
            ))
          : (this._selectActivityId = Number(
              e.target.closest(".detail-panel").dataset.id,
            ));

        if (!editBtn || !this._selectActivityId) {
          errorMessage("Click any one of activies on list first!");
          return;
        }

        this._formEdit.classList.toggle("hidden");
        this._overlay.classList.toggle("hidden");

        this._editSelectedActivities(activities());
      });
    });
  }

  _editSelectedActivities(activities) {
    const foundActivity = activities.find(
      (activity) => activity.id === this._selectActivityId,
    );

    this._currentActivity = foundActivity;
    this._selectedActivity(this._currentActivity);
  }

  submitEditActivity(handler) {
    this._formInput.addEventListener("submit", (e) => {
      e.preventDefault();

      const inputStartTime = `${to24HourFormat(this._inputStartHour.value, this._startPeriod.value)} : ${this._inputStartMinute.value}`;
      const inputEndTime = `${to24HourFormat(this._inputEndHour.value, this._endPeriod.value)} : ${this._inputEndMinute.value}`;

      this._editedData = {
        id: this._currentActivity.id,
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
        createdAt: new Date(this._detailCreatedAt.textContent),
      };

      // replace old formated list activity
      const selectedActivity = this._rowContainer.querySelector(
        `[data-id="${this._editedData.id}"]`,
      );
      selectedActivity.outerHTML = this.activityMarkup(this._editedData);

      this.detailValue(this._editedData);
      handler(this._currentActivity, this._editedData);
      succesMessage("Activity has been edited");
    });

    this.closeEditActivity();
  }

  _selectedActivity(activity) {
    id: activity.id;
    this._inputTitle.value = activity.title;
    this._inputCategory.value = activity.category;
    this._inputDate.value = activity.date;

    console.log(tiemFormatConverter(activity.endTime));

    this._inputStartHour.value = tiemFormatConverter(activity.startTime).hour;
    this._inputStartMinute.value = tiemFormatConverter(activity.startTime).min;

    this._inputEndHour.value = tiemFormatConverter(activity.endTime).hour;
    this._inputEndMinute.value = tiemFormatConverter(activity.endTime).min;

    this._startPeriod.value = tiemFormatConverter(activity.startTime).period;
    this._endPeriod.value = tiemFormatConverter(activity.endTime).period;

    this._inputDescription.value = activity.description;
  }

  closeEditActivity() {
    [this._overlay, this._formActionBtn, this._editFormBtn].forEach(
      (element) => {
        element.addEventListener("click", (e) => {
          this._formEdit.classList.toggle("hidden");
          this._overlay.classList.toggle("hidden");
        });
      },
    );
  }

  // HANDLE DELETE FORM
  deleteActivites(handler) {
    [this._rowContainer, this._detailContainer].forEach((deleteBtn) => {
      deleteBtn.addEventListener("click", (e) => {
        const deleteBtn = e.target.closest(
          ".btn-delete, .btn-panel--secondary",
        );

        if (!deleteBtn) return;

        const getId = deleteBtn.closest(".btn-delete")
          ? deleteBtn.closest(".list-row")
          : deleteBtn.closest(".detail-panel");

        const activityId = getId.dataset.id;

        if (!activityId) {
          errorMessage("Click any one of activies on list first!");
          return;
        }

        const activityEl = document.querySelector(`[data-id="${activityId}"]`);

        showDeleteValidation(() => {
          activityEl.remove();
          this.detailDefaultValue();
          handler(activityId);
          succesMessage("Activity has been deleted");
        });
      });
    });
  }

  detailDefaultValue() {
    this._detailContainer.dataset.id = "";

    this._detailCategory.textContent = "Category";
    this._detailCategory.className = `badge-category badge--work`;
    this._detailTitle.textContent = "Select Your Activity...";
    this._detailDate.textContent = "";
    this._detailDuration.textContent = "";
    this._detailTimeSesstion.textContent = "";
    this._detailNotes.textContent = "your note/description...";
    this._detailCreatedAt.textContent = "";
  }

  // HANDLE CATEGORY
  renderCategoryTab(categories) {
    const categoryContainer = document.querySelector(".category");
    const btnCategories = document.querySelectorAll(".btn-category");

    btnCategories.forEach((btn) => {
      if (btn.classList.contains("all-category")) return;
      btn.remove();
    });

    categories.forEach((category) => {
      categoryContainer.insertAdjacentHTML(
        "beforeend",
        `<button class="btn-category">${uppercaseAtFirst(category)}</button>`,
      );
    });
  }

  // category
  categories(activies) {
    const categories = document.querySelector(".category");

    categories.addEventListener("click", (e) => {
      const selectBtn = e.target.closest(".btn-category");
      if (!selectBtn) return;

      const selectedCategory = selectBtn.innerText.toLowerCase();

      this.setFocusCategory(selectedCategory);
      const selectedActivity = activies.filter((activity) => {
        return activity.category === selectedCategory;
      });

      this.removeActivityList();

      if (selectedActivity.length === 0 && selectedCategory !== "all") {
        this.renderEmptyActivities();
      }

      if (selectedCategory === "all")
        activies.forEach((activity) => this.renderActivityList(activity));

      selectedActivity.forEach((activity) => this.renderActivityList(activity));
    });
  }

  setFocusCategory(category) {
    const categoryBtns = document.querySelectorAll(".btn-category");
    const selectBtn = [...categoryBtns].find(
      (el) => el.textContent.toLowerCase().trim() === category,
    );

    categoryBtns.forEach((btn) => btn.classList.remove("btn-category-focus"));
    selectBtn.classList.add("btn-category-focus");
  }
}

export default new ActivitiesViews();
