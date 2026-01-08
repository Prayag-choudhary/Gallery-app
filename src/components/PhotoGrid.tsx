import { useState, useEffect } from 'react'
import Photo from './Photo'
// const url=`https://api.unsplash.com/photos/?client_id=xE_YgzWz2xuvZOOkc_HXh_0fXN0DP1_yjH56eTl0w5E;page=${page}`;
import type { PhotoType } from "../types";

export default function photoGrid() {
    const [photos, setPhotos] = useState<PhotoType[]>([]);
    // const [activeSpan,setActiveSpan] = useState<boolean>(false);
    const [page,setPage]=useState<number>(1);
    const [loading, setLoading] = useState<boolean>(false);

    const getPhotos= async() =>{
        setLoading(true);
        const response = await fetch(`https://api.unsplash.com/photos/?client_id=xE_YgzWz2xuvZOOkc_HXh_0fXN0DP1_yjH56eTl0w5E;page=${page}`);
        const photos = await response.json();
        
        setPhotos(prev=>[...prev,...photos]);
        setLoading(false);
    }

    useEffect(()=>{
        getPhotos();
        const handleScroll = () =>{
            if(!loading){
                setPage(prev=>prev+1);
            }
        }
        
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [page,loading]);

    

  return (
    <>
        <div className={`grid  grid-cols-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4`}>
                {photos.map((photo,index) => (
                    <div
                        key={photo.id}
                        className={index % 7 === 0 ? "col-span-2 row-span-2" : ""}
                        >
                        <Photo key={photo.id}  photo={photo} />
                        
                    </div>
                ))}
        </div>
        {loading && <p>Loading...</p>}

    </>
  )
}
