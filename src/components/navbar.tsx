import React from 'react'

export default function navbar() {
  return (
    <>
        <nav className='bg-[#1A3636] flex justify-center gap-8'>
            <p className='text-[#D6BD98] text-base lg:text-xl md:text-base sm:text-xs absolute top-0.25 left-0.5'>Natural Gallery</p>
            <div className='bg-[#40534C] gap-4 '>
                <input className='text-xs  appearance-none   rounded-lg 'type=" text" placeholder='search'/>
                <button className='bg-inherit '>
                    <i className="fi fi-br-search text-white cursor-pointer text-sm"></i>
                </button>
            </div>
        </nav>
    </>
  )
}
