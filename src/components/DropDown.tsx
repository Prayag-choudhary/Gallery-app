import { useReducer } from "react";
import {  dropdownReducer,dropdownInitialState } from "./reducers/DropDReducer";
import type { Tab } from "../types";

const options: Tab[] = ["For You", "Saved", "Trending"];

export default function Dropdown() {
  const [state, dispatch] = useReducer(dropdownReducer, dropdownInitialState);

  return (
    <div className="relative h-2 ">
      <button
        onClick={() => dispatch({ type: "TOGGLE" })}
        className="flex items-center gap-1 bg-[#93BFC7] text-white px-1 py-1 rounded-md"
      >
        {state.selected}
        <span className="text-xs">▼</span>
      </button>

      {state.open && (
        <div className="absolute left-0 mt-2 w-15 bg-white shadow border rounded-md">
          {options.map((tab) => (
            <button
              key={tab}
              onClick={() => dispatch({ type: "SELECT", payload: tab })}
              className="block text-left px-1 py-1 hover:bg-gray-100"
            >
              {tab}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}



 