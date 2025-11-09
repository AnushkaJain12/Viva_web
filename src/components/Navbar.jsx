import React , {useState} from 'react'
import {Menu,X} from "lucide-react";


function Navbar() {

    const [isOpen , setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className='flex items-center justify-between px-9 py-6 bg-[#04091d] w-full top-0 z-50 transition duration-300 text-white '>
        {/* Medium screen logo*/}
        <img className=' hidden md:block w-32 md:w-40 cursor-pointer'
        src="https://d2tfnz5m7k1weq.cloudfront.net/nav_logo.webp" 
        /> 
        
        {/* Small screen logo*/}
        <img className='md:hidden cursor-pointer'
        src="https://d2tfnz5m7k1weq.cloudfront.net/small_viva_img.webp" 
        />

        {/* Desktop Menu*/}
        <ul className='hidden md:flex gap-8 text-lg'>
            <li className='hover:text-orange-500 cursor-pointer'>HOME</li>
            <li className='hover:text-orange-500 cursor-pointer'>EVENTS</li>
            <li className='hover:text-orange-500 cursor-pointer'>SPONSORS </li>
            <li className='hover:text-orange-500 cursor-pointer'>OUR TEAM</li>
        </ul>

        {/*Mobile Menu Icon*/}
        <div className="md:hidden cursor-pointer" onClick={toggleMenu}>
        {isOpen ? <X size={28} /> : <Menu size={28} />}
        </div>

        {/* Mobile Dropdown Menu */}
      {isOpen && (
        <ul className="absolute top-16 left-0 w-full flex flex-col items-center gap-6 py-6 text-lg md:hidden">
          <li className='hover:text-orange-500 cursor-pointer'>HOME</li>
            <li className='hover:text-orange-500 cursor-pointer'>EVENTS</li>
            <li className='hover:text-orange-500 cursor-pointer'>SPONSORS </li>
            <li className='hover:text-orange-500 cursor-pointer'>OUR TEAM</li>
        </ul>
      )}

      <button className=' hidden lg:flex bg-transparent border-2 border-blue-500 hover:bg-white/10 transition-all duration-300 h-9 p-[4px] px-4 rounded-[25px] text-lg  items-center gap-2'> Registen Now </button>
        
    </nav>
  )
}

export default Navbar