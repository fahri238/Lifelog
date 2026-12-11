import { getActivityData } from "../model/state";
import SearchView from "../views/SearchView";

export const handlerSearchController = () => {
  SearchView.searchHandler(getActivityData());
};
