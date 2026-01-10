
const emojiUrls = {
  happy1 : new URL('../assets/happy_1.png', import.meta.url).toString(),
  happy2: new URL('../assets/happy (2).png', import.meta.url).toString(),
  happy3: new URL('../assets/happy (3).png', import.meta.url).toString(),
  sad: new URL('../assets/sad.png', import.meta.url).toString(),
  angry: new URL('../assets/angry.png', import.meta.url).toString(),
  cry: new URL('../assets/cry.png', import.meta.url).toString(),
  

};
type  emojiClose = {
  onClose:()=>void;
}

export default function Emojis( {onClose}:emojiClose ) {
  return (
    <>
        <div
        className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
        onClick={onClose}
      >
        <div
          className="relative bg-[#93BFC7] flex justify-center items-center h-6 w-40  rounded-lg overflow-hidden shadow-xl"
          onClick={(e) => e.stopPropagation()} 
        >
            <button  role="button" className={`cursor-pointer flex h-4 w-4 bg-center bg-cover rounded-full` } style={{ backgroundImage: `url(${emojiUrls.happy1})` } }></button>
            <button  role="button" className={`cursor-pointer flex h-4 w-4 bg-center bg-cover rounded-full` } style={{ backgroundImage: `url(${emojiUrls.sad})` }}></button>
            <button  role="button" className={`cursor-pointer flex h-4 w-4 bg-center bg-cover rounded-full` } style={{ backgroundImage: `url(${emojiUrls.angry})` }}></button>
            <button  role="button" className={`cursor-pointer flex h-4 w-4 bg-center bg-cover rounded-full` } style={{ backgroundImage: `url(${emojiUrls.cry})` }}></button>
            <button
              className="absolute top-px right-px  text-black/60 rounded-full px-3 py-1 text-xs"
              onClick={onClose}
            >
              <i className="fi fi-rr-cross-circle"></i>
            </button>
          </div>
        </div>
    </>
  )
}
