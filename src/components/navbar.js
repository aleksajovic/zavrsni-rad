import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button, IconButton, Navbar, MobileNav, Typography } from '@material-tailwind/react';
import { useDrawer } from './DrawerContext';
import { useCart } from './cartContext';
import { FaBars as Menu, FaTimes as X } from 'react-icons/fa';

import bluelogo from '../slike/bluelogo.svg';
import cart from '../slike/shopping-cart.png';

export function StickyNavbar() {
  const [openNav, setOpenNav] = useState(false);
  const { openDrawer } = useDrawer();
  const { cartItems } = useCart();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 960) {
        setOpenNav(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navList = (
    <ul className="mt-2 mb-4 flex flex-col gap-2 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center lg:gap-4">
      <li className="p-1 font-normal">
        <Link to="/vesti" className="font-medium text-[16px] flex items-center text-black">Vesti</Link>
      </li>
      <li className="p-1 font-normal">
        <Link to="/trofeji" className="font-medium text-[16px] flex items-center text-black">Trofeji</Link>
      </li>
      <li className="p-1 font-normal">
        <Link to="/igraci" className="font-medium text-[16px] flex items-center text-black">Igrači</Link>
      </li>
      <li className="p-1 font-normal">
        <Link to="/kontakt" className="font-medium text-[16px] flex items-center text-black">Kontakt</Link>
      </li>
      <li className="p-1 font-normal">
        <Link to="/proizvodi" className="font-medium text-[16px] flex items-center text-black">Proizvodi</Link>
      </li>
    </ul>
  );

  return (
    <Navbar className="z-[998] sticky top-0 h-max max-w-full rounded-none px-4 py-2 lg:px-8 lg:py-4">
      <div className="flex items-center justify-between text-blue-gray-900">
        {/* Logo i naziv */}
        <div className="gap-3 flex flex-row-reverse items-center">
          <Typography as="a" href="/" className="mr-4 cursor-pointer py-1.5 font-medium">
            Real Madrid CF
          </Typography>
          <img className="w-14" src={bluelogo} alt="rmlogo" />
        </div>
        {/* Desktop navigacija */}
        <div className="hidden lg:flex items-center gap-4">
          {navList}
          <IconButton variant="text" className="relative" onClick={openDrawer}>
            <img className="h-6" src={cart} alt="cart" />
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5">
                {cartItems.length}
              </span>
            )}
          </IconButton>
        </div>
        {/* Dugme za otvaranje mobilnog menija */}
        <div className="lg:hidden">
          <IconButton variant="text" onClick={() => setOpenNav(!openNav)}>
            {openNav ? <X size={24} /> : <Menu size={24} />}
          </IconButton>
        </div>
      </div>
      {/* Mobilni meni */}
              
      <MobileNav open={openNav} className="lg:hidden">
        {navList}
      </MobileNav>
      <div className="lg:hidden  absolute right-14 top-4">
    <IconButton variant="text" className="" onClick={openDrawer}>
        
            <img className="h-6" src={cart} alt="cart" />
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5">
                {cartItems.length}
              </span>
            )}
    
   </IconButton>
         </div>

    </Navbar>
    
  );
}
