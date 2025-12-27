import React from 'react'

const Footer = () => {
  return (
    <div className='bg-slate-800 text-white flex flex-col justify-between items-center bottom-0 w-full'>
        <div className="logo font-bold text-white text-2xl">
       <span className='text-green-500'> &lt;</span>
        Pass
        <span className='text-green-500'>OP/&gt;</span>
        </div>
        <div className='flex justify-center items-center  text-lg'>
    Created with <img className='w-10 mx-2' src="icons/Heart.svg" alt="" />by MumtajKhan
        </div>
    </div>
  )
}

export default Footer
