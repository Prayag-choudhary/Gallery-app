import type { DropDownState, DropDownAction } from "../../types";

export const dropdownInitialState: DropDownState = {
  open: false,
  selected: "For You"
};

export function dropdownReducer(
  state: DropDownState,
  action: DropDownAction
): DropDownState {
  switch (action.type) {
    case "TOGGLE":
      return { ...state, open: !state.open };

    case "SELECT":
      return { ...state, open: false, selected: action.payload };

    case "CLOSE":
      return { ...state, open: false };

    default:
      return state;
  }
}

