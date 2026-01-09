import type { PhotoState, PhotoAction } from "../../types";

export const initialState: PhotoState = {
  photos: [],
  loading: false,
  error: null,
  page: 1,
};

export function photoReducer( state: PhotoState,action: PhotoAction ): PhotoState {
  switch (action.type) {
    case "LOAD_START":
      return { ...state, loading: true, error: null };

    case "LOAD_SUCCESS":
      return {
        ...state,
        loading: false,
        photos: [...state.photos, ...action.payload],
      };

    case "LOAD_ERROR":
      return { ...state, loading: false, error: action.payload };

    case "NEXT_PAGE":
      return { ...state, page: state.page + 1 };

    default:
      return state;
  }
}
