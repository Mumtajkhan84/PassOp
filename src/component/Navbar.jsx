import React from 'react'

const Navbar = () => {
  return (
   <nav className='bg-slate-800 text-white'>
   <div className="flex justify-between items-center h-14 px-3.5 py-5 mycontainer ">

    <div className="logo font-bold text-white text-2xl">
       <span className='text-green-500'> &lt;</span>
        Pass
        <span className='text-green-500'>OP/&gt;</span>
        </div>
{/* <ul>
    <li className='flex gap-3.5'>
        <a className='hover:font-bold' href="#">Home</a>
        <a className='hover:font-bold' href="#">About</a>
        <a className='hover:font-bold' href="#">Contact</a>
    </li>
</ul> */}
<button className='text-white bg-green-700 rounded-full my-2  flex gap-2 justify-center items-center   hover:bg-green-800 cursor-pointer ring-1'>
  <img className='invert p-1 w-12' src="/icons/github.svg" alt="github" />
  <span className='font-bold '>Github</span>
</button>
   </div>
   </nav>
  )
}

export default Navbar
