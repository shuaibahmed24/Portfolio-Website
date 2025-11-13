import React, { useState } from 'react';
import { RiCloseLine, RiMenu2Line } from '@remixicon/react';

const Navbar = () => {
  const [menu, setMenu] = useState(false);

  return (
    <nav className="flex flex-wrap justify-between items-center text-white px-10 pt-6 md:px-20 transition-all duration-300">
      {/* Logo */}
      <span className="text-xl md:text-2xl font-bold tracking-wide hover:scale-105 transition-transform duration-300 cursor-pointer">
        Portfolio
      </span>

      {/* Desktop Menu */}
      <ul
        className={`${
          menu ? 'block' : 'hidden'
        } mx-24 py-2 mt-4 font-semibold md:mt-0 bg-black bg-opacity-30 px-4 rounded-xl md:bg-transparent md:static md:flex md:mx-0 gap-6 shadow-md md:shadow-none transition-all duration-500 ease-in-out`}
      >
        {[
          { name: 'About ', link: '#About' },
          { name: 'Experience', link: '#Experience' },
          { name: 'Projects', link: '#Projects' },
          { name: 'Education', link: '#Education' },
          { name: 'Contact', link: '#Footer' },
        ].map((item, index) => (
          <a href={item.link} key={index}>
            <li className="group relative cursor-pointer transition-all duration-300 hover:scale-105 p-1 md:p-0">
              {item.name}
              {/* Underline animation */}
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </li>
          </a>
        ))}
      </ul>

      {/* Mobile Icons */}
      <div className="md:hidden">
        {menu ? (
          <RiCloseLine
            size={30}
            onClick={() => setMenu(false)}
            className="absolute right-10 top-6 cursor-pointer transition-transform duration-300 hover:rotate-90"
          />
        ) : (
          <RiMenu2Line
            size={30}
            onClick={() => setMenu(true)}
            className="absolute right-10 top-6 cursor-pointer transition-transform duration-300 hover:scale-110"
          />
        )}
      </div>
    </nav>
  );
};

export default Navbar;
