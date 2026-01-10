import type { PhotoType } from "../types";
import Emojis from "./emojis";
import { useState } from "react";
type PhotoViewProps = {
  photo: PhotoType;
  onClose: () => void;
};

export default function PhotoView({ photo, onClose }: PhotoViewProps) {
  const [liked, setLiked] = useState<boolean>();
  const [emoji, setEmoji] = useState<boolean>();
  const [booMark, setBookMark] = useState<boolean>();

  const handleEmoji = () => {
    setEmoji(true);
  };
  return (
    <>
      <div
        className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
        onClick={onClose}
      >
        <div
          className="relative bg-white rounded-lg overflow-hidden shadow-xl"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={photo.urls.full}
            alt="large"
            className="max-h-[80vh] max-w-[80vw] object-contain"
          />

          <button
            className="absolute top-1 right-0.5  text-black/60 rounded-full px-3 py-1 text-xs"
            onClick={onClose}
          >
            <i className="fi fi-rr-cross-circle"></i>
          </button>
          <div className="max-h-screen flex justify-between max-w-screen text-[8px] bg-[#CBF3BB]">
            <div className="flex relative left-0.5">
              <button
                className="flex pl-px"
                onClick={() => setLiked((prev) => !prev)}
              >
                {liked ? (
                  <i className="fi fi-rr-social-network"></i>
                ) : (
                  <i className="fi fi-sr-thumbs-up"></i>
                )}
              </button>
              <button className="flex pl-px" onClick={handleEmoji}>
                <i className="fi fi-rr-grin-stars"></i>
                {emoji && <emojis onClose={() => setEmoji(false)} />}
              </button>
              <button className="flex pl-px">
                <i className="fi fi-rs-comment"></i>
              </button>
            </div>
            <div className="flex relative right-0.5">
              <button
                className="flex"
                onClick={() => setBookMark((prev) => !prev)}
              >
                {booMark ? (
                  <i className="fi fi-rr-bookmark"></i>
                ) : (
                  <i className="fi fi-sr-bookmark"></i>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
