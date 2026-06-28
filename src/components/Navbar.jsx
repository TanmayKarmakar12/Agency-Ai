import React, { useState } from 'react'
import assets from '../assets/assets'
import ThemeToggleBtn from './ThemeToggleBtn';
import { motion } from "motion/react";
import { animate } from 'motion';

const Navbar = ({ theme, setTheme }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <motion.div initial={{opacity: 0, y: -50}} animate={{opacity: 1, y: 0}} transition={{duration: 0.6, ease: 'easeOut'}} className='flex justify-between items-center px-4 sm:px-12 lg:px-24 xl:px-40 py-4 sticky top-0 z-20 
    backdrop-blur-xl font-medium bg-white/50 dark:bg-gray-900/70'>

        {/* Brand Logo */}
        <img src={theme === 'dark' ? assets.logo_dark : assets.logo} className='w-32 sm:w-40' alt="Logo" />

        {/* Navigation Sidebar Wrapper */}
        <div className={`
          text-gray-700 dark:text-white sm:text-sm flex gap-5 transition-all duration-300
          /* Mobile Overrides: Forces it to stick to the top right screen viewport */
          max-sm:fixed max-sm:top-0 max-sm:right-0 max-sm:bottom-0 max-sm:z-30
          max-sm:h-screen max-sm:flex-col max-sm:bg-primary max-sm:text-white max-sm:pt-20
          ${!sidebarOpen ? 'max-sm:w-0 max-sm:pl-0 overflow-hidden' : 'max-sm:w-60 max-sm:pl-10'} 
          /* Desktop Setup */
          sm:items-center
        `}>
          
          {/* Close Icon */}
          <img 
            src={assets.close_icon} 
            className='w-5 absolute right-4 top-5 sm:hidden cursor-pointer' 
            alt="Close Menu" 
            onClick={() => setSidebarOpen(false)}
          />

          <a href="#" className='sm:hover:border-b' onClick={() => setSidebarOpen(false)}>Home</a>
          <a href="#services" className='sm:hover:border-b' onClick={() => setSidebarOpen(false)}>Services</a>
          <a href="#our-work" className='sm:hover:border-b' onClick={() => setSidebarOpen(false)}>Our Work</a>
          <a href="#contact-us" className='sm:hover:border-b' onClick={() => setSidebarOpen(false)}>Contact Us</a>
        </div>

        {/* Right Action Side */}
        <div className='flex items-center gap-2 sm:gap-4'>

            <ThemeToggleBtn theme={theme} setTheme={setTheme}/>
            
            {/* Menu Open Icon */}
            <img 
              src={theme === 'dark' ? assets.menu_icon_dark : assets.menu_icon} 
              alt="Open Menu" 
              onClick={() => setSidebarOpen(true)} 
              className='w-8 sm:hidden cursor-pointer'
            />
            
            {/* Connect Button */}
            <a href="#contact-us" className='text-sm max-sm:hidden flex items-center gap-2 bg-primary text-white px-6 py-2
            rounded-full cursor-pointer hover:scale-103 transition-all'>
                Connect <img src={assets.arrow_icon} width={14} alt="" />
            </a>
        </div>
      
    </motion.div>
  )
}

export default Navbar