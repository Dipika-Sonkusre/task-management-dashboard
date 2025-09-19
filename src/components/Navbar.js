import React, { useState } from 'react';
import Logo from '../assets/logo.jpg';
import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
  const [activeLink, setActiveLink] = useState('home');
  const [mobileView, setMobileView] = useState(false);

  const toggleMenu = () => {
    setMobileView((prev) => !prev);
  };

  const handleLinkClick = (link) => {
    setActiveLink(link);
    setMobileView(false);
  };

  return (
    <div className='flex justify-between items-center py-0 shadow-xl border-[1px] border-gray-200 px-14'>
      <div>
        <Link to='/'>
          <img src={Logo} alt='Task Management Logo' width={100} />
        </Link>
      </div>
      <div className='hidden md:flex gap-3 mr-6'>
        {/* It is possible to navigate and highlight both using <Navlink> not using <Link> */}
        <NavLink
          to='/'
          onClick={() => handleLinkClick('home')}
          className={({ isActive }) =>
            isActive ? 'text-orange-600' : 'text-black'
          }
        >
          Home
        </NavLink>
        <NavLink
          to='/tasks'
          onClick={() => handleLinkClick('tasks')}
          className={({ isActive }) =>
            isActive ? 'text-orange-600' : 'text-black'
          }
        >
          Task Management
        </NavLink>
      </div>
      {/* <div
        className='block md:hidden text-2xl cursor-pointer transition duration-[0.5s]'
        onClick={toggleMenu}
      >
        {mobileView ? <X /> : <Menu />}
      </div> */}

      <div
        className='block md:hidden cursor-pointer space-y-1.5 z-50'
        onClick={toggleMenu}
      >
        <div
          className={`w-6 h-0.5 bg-black transition-all duration-300 ${
            mobileView ? 'transform rotate-45 translate-y-2' : ''
          }`}
        ></div>
        <div
          className={`w-6 h-0.5 bg-black transition-all duration-300 ${
            mobileView ? 'opacity-0' : ''
          }`}
        ></div>
        <div
          className={`w-6 h-0.5 bg-black transition-all duration-300 ${
            mobileView ? 'transform -rotate-45 -translate-y-2' : ''
          }`}
        ></div>
      </div>

      {/* Mobile Menu */}
      {mobileView && (
        <div className='absolute top-[6.4rem] left-0 w-full shadow-md lg:hidden z-20 bg-white bg-opacity-95 py-4'>
          <div className='flex flex-col items-start space-y-4 uppercase p-25 tracking-1.5 px-6'>
            <NavLink
              to='/'
              onClick={() => handleLinkClick('home')}
              className={({ isActive }) =>
                isActive ? 'text-orange-600' : 'text-black'
              }
            >
              Home
            </NavLink>
            <NavLink
              to='/tasks'
              onClick={() => handleLinkClick('tasks')}
              className={({ isActive }) =>
                isActive ? 'text-orange-600' : 'text-black'
              }
            >
              Task Management
            </NavLink>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
