import { getActivityData } from "./state";

export const outputModel = (keyword) => {
  const output =
    keyword.length !== 0
      ? getActivityData().filter((activity) =>
          activity.title.toLowerCase().includes(keyword),
        )
      : [];

  return output;
};
