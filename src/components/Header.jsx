import React, { useState } from 'react';
import { navItems } from '../constants/index.js';
import {Menu, X} from 'lucide-react';


export const Header = () => {

    const [mobileNavOpen, setMobileNavOpen] = useState(false);
    const toggleMobileNav = () => {
        setMobileNavOpen(!mobileNavOpen);
    }

  return (
    <nav className='sticky top-0 z-50 py-3 backdrop-blur-lg border-b 
    border-neutral-700/80'>
        <div className='container px-4 mx-auto relative text-sm'>
            <div className='flex justify-between items-center'>
                <div className="flex space-x-3">
                    <img src='kyverno-logo.svg' alt="kyverno logo" className='
                    w-8 h-8'/>
                    <span className='text-xl tracking-tight'>Kyverno</span>
                </div>
                <ul className='hidden lg:flex ml-14 space-x-12'>
                    {navItems.map((item, index) => (
                        <li key={index}>
                            <a href={item.href}>{item.label}</a>
                        </li>
                    ))}
                </ul>
                <div className="hidden lg:flex justify-center space-x-12 
                items-center">
                    <a href="#" className='py-2 px-3 border border-primary-100 
                    rounded-md'>
                       Playground
                    </a>
                    <a href="#" className='bg-primary-100 py-2 px-3 rounded-md'>
                        Get Started
                    </a>
                </div>
                <div className="lg:hidden md:flex flex-col justify-end">
                    <button onClick={toggleMobileNav}>
                        {mobileNavOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>
             {mobileNavOpen && (
                <div className="fixed right-0 z-20 bg-dark-50 w-full p-12 flex 
                flex-col justify-start items-center space-y-3 lg:hidden" >
                    <ul>
                        {navItems.map((item, index) => (
                            <li key={index} className='py-4'>
                                <a href={item.href}>{item.label}</a>
                            </li>
                        ))}
                    </ul>
                    <div className="flex space-x-6">
                        <a href="#" className='py-2 px-3 border border-primary-100 
                    rounded-md'>
                       Playground
                         </a>
                         <a href="#" className='bg-primary-100 py-2 px-3 rounded-md'>
                        Get Started
                         </a>
                    </div>
                </div>
            )}
        </div>
    </nav>
  )
}

