import { getTimeFormatToggle } from "../model/settingsModel";

export const _numbersOnly = (numbers) => {
  return numbers.replace(/\D/g, "");
};

export const formattedDate = (date) => {
  const dateObject = new Date(date);
  const dateFormatted = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return dateFormatted.format(dateObject);
};

export const formatedHoursMinutes = (time) => {
  const hoursObject = new Date(time);
  const hoursFormatted = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return format2DigitHourMin(hoursFormatted.format(hoursObject));
};

// 19 => 7PM, 6 => 6AM
const toAmPmFormat = (hour) => {
  const hourNumb = Number(hour);
  if (getTimeFormatToggle()) return hourNumb;

  const pmHour = hourNumb % 12;
  return hourNumb > 12
    ? String(pmHour).padStart(2, "0")
    : String(hourNumb).padStart(2, "0");
};

// 24 format = 1:0 => 01:00, AM/PM format = 19:00 => 07:00
export const format2DigitHourMin = (hourAndMin) => {
  // 1:0
  const formatted = hourAndMin
    .replaceAll(" ", "")
    .split(":")
    .map((el) => el.padStart(2, "0"));

  // [01,00]
  const [hour, min] = formatted.slice(0, 2);

  const isAm = Number(hour) < 12 ? "AM" : "PM";
  const format24 = `${hour}:${min}`;
  const formatAmPM = `${toAmPmFormat(hour)}:${min} ${isAm}`;

  return getTimeFormatToggle() ? format24 : formatAmPM;
};

export const tiemFormatConverter = (hourMin) => {
  const [hour, min] = hourMin.replaceAll(" ", "").split(":");

  // return 24H format
  if (getTimeFormatToggle()) return { hour: hour, min: min };

  const periodConverter = hour < 12 ? "AM" : "PM";
  const AmPmConverter = hour < 12 ? hour : hour % 12;
  return { hour: AmPmConverter, min: min, period: periodConverter };
};

export const getIdActivity = () => {
  return Date.now();
};

export const getDurationMin = (duration) => {
  const hour = Number(_numbersOnly(duration).slice(0, 2));
  const min = Number(_numbersOnly(duration).slice(2));
  return hour * 60 + min;
};

export const getTimeNow = () => {
  const timeNow = new Date();
  return timeNow;
};

export const formattedCreatedAt = (unformatedDate) => {
  const unformated = new Date(unformatedDate);

  return `${formattedDate(unformated)}, ${formatedHoursMinutes(unformated)}`;
};

export const formattedDuration = (duration) => {
  const getHour = Math.trunc(duration);
  const getMinutes = (duration * 60) % 60;

  const formatted = `${String(getHour).padStart(2, "0")}h ${String(getMinutes).padStart(2, "0")}m`;
  return formatted;
};

// 5AM => 5, 5PM => 17
export const to24HourFormat = (
  hour,
  period = null,
  is24Format = getTimeFormatToggle(),
) => {
  const hourNumb = Number(hour);
  if (is24Format || !period) return hourNumb;

  const baseHour = hourNumb % 12;
  return period === "PM" ? 12 + baseHour : baseHour;
};
