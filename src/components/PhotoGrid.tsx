import { useEffect, useReducer } from "react";
import Photo from "./Photo";
import type { PhotoType } from "../types";
import Loader from "./Loader";
import { photoReducer, initialState } from "./reducers/PhotoReducer";

export default function PhotoGrid() {
  const [state, dispatch] = useReducer(photoReducer, initialState);

  useEffect(() => {
    const getPhotos = async () => {
      dispatch({ type: "LOAD_START" });

      try {
        const response = await fetch(
          `https://api.unsplash.com/photos/?client_id=xE_YgzWz2xuvZOOkc_HXh_0fXN0DP1_yjH56eTl0w5E&page=${state.page}&per_page=20`
        );
        const photos = await response.json();

        dispatch({ type: "LOAD_SUCCESS", payload: photos });
      } catch (err) {
        if(err instanceof Error){
          dispatch({ type: "LOAD_ERROR", payload: err.message });
        } else {
          dispatch({ type: "LOAD_ERROR", payload: String(err) });
        }
      }
    };
    
    

    getPhotos();
    
  }, [state.page]);

  
  useEffect(() => {
    const checkBottom = () => {
      if (
        window.innerHeight + window.scrollY >=
          document.body.scrollHeight - 10 &&
        !state.loading
      ) {
        dispatch({ type: "NEXT_PAGE" });
      }
    };

    window.addEventListener("scroll", checkBottom);
    return () => window.removeEventListener("scroll", checkBottom);
  }, [state.loading]);

  return (
    <>
      {state.loading && <Loader />}

      <div className="grid pt-1 gap-2 bg-[#CBF3BB] grid-cols-6">
        {state.photos.map((photo: PhotoType) => (
          <Photo key={photo.id} photo={photo} />
        ))}
      </div>

      {state.error && <p>Error: {state.error}</p>}
    </>
  );
}
