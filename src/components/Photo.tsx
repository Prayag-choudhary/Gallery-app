import type { PhotoType } from "../types";
import { useState } from 'react';
import PhotoView from './PhotoView'
type PhotoProps = {
  photo: PhotoType;
};

export default function Photo({ photo }: PhotoProps) {
    const [active, setActive] = useState(false);

  const handleClick = () => {
    setActive(true);
  };
  return (
    <>
        <img  loading="lazy" src={photo.urls.thumb} alt="photo" className=" aspect-square object-cover rounded-lg  cursor-pointer  hover:scale-105  transition" onClick={handleClick}/>
        {active && <PhotoView photo={photo} onClose={() => setActive(false)} />}
    </>
  )
}
