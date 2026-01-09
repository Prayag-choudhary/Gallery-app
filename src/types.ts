export interface PhotoType {
  id: string;
  urls: {
    raw: string;
    full: string;
    regular: string;
    small: string;
    thumb: string;
  }

}
export interface errorType{
  err:number|string|undefined;
}
export interface PhotoState {
  photos: PhotoType[];
  loading: boolean;
  error: string | null;
  page: number;
}

export type PhotoAction =
  | { type: "LOAD_START" }
  | { type: "LOAD_SUCCESS"; payload: PhotoType[] }
  | { type: "LOAD_ERROR"; payload: string }
  | { type: "NEXT_PAGE" }
  | { type: "RESET" };

export type Tab = "For You" | "Saved" | "Trending";

export interface DropDownState {
  open: boolean;
  selected: Tab;
}

export type DropDownAction =
  | { type: "TOGGLE" }
  | { type: "SELECT"; payload: Tab }
  | { type: "CLOSE" };
