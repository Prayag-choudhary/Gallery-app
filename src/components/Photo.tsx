import type { PhotoType } from "../types";
type PhotoProps = {
  photo: PhotoType;
};

export default function Photo({ photo }: PhotoProps) {
    
  return (
    <>
        <img  loading="lazy" src={photo.urls.thumb} alt="photo" className=" aspect-square object-cover rounded-lg  cursor-pointer  hover:scale-105  transition" />
    </>
  )
}
