import DropDown from './DropDown'
export default function navbar() {
  return (
    <>
        <nav className='bg-[#ECF4E8] flex justify-center flex-row pb-2 gap-6'>
            <p className='text-[#93BFC7]  text-xs sm:text-sm md:text-base lg:text-xl relative top-0.25 left-0.5'>Natural Gallery</p>
            <div className='bg-[#CBF3BB] flex  justify-center relative top-1 gap-4 h-6 rounded-full '>
                <input className='text-xs h-4  relative top-0 flex pl-2 outline-none focus:outline-none focus:ring-0 placeholder:italic'  type=" text" placeholder='  search'/>
                <button className='bg-[#93BFC7] text-white relative top-1.5 right-2 h-4 w-4 cursor-pointer rounded-full flex items-center justify-center'>
                    <i className="fi fi-br-search text-[10px]"></i>
                </button>
            </div>
            <div className="text-[#93BFC7] relative top-px  text-xs">
              <DropDown/>
            </div>
        </nav>
    </>
  )
}
