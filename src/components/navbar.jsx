import React, { useEffect, useState } from 'react';
import logo from "../assets/logo.png"
import { Link } from 'react-router';
import { Menu, X } from 'lucide-react';

function Navbar() {
    const [isMenuClicked, setIsMenuClicked] = useState(false);
    const [scrollPos, setScrollPos] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollPos(window.scrollY);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <>
            <div className={`fixed flex justify-between items-center w-full h-20 z-50 md:pl-10 md:pr-10 pl-4 pr-4 
                ${scrollPos > 150 ? "bg-white/30 backdrop-blur-md" : "bg-transparent"} 
                transition-colors duration-500 ease-in-out`}
            >
                <a className='flex gap-2 justify-center items-center' href="/">
                    <img className='md:w-16 w-14' src={logo} />
                </a>
                <div className='md:flex justify-center items-center gap-10 hidden'>
                    <Link className={`text-lg ${scrollPos > 150 ? "text-black" : "text-white"} hover:text-blue-800 cursor-pointer font-bold`} to={"/"}>Home</Link>
                    <Link className={`text-lg ${scrollPos > 150 ? "text-black" : "text-white"} hover:text-blue-800 cursor-pointer font-bold`} to={"/about"}>About</Link>
                    <Link className={`text-lg ${scrollPos > 150 ? "text-black" : "text-white"} hover:text-blue-800 cursor-pointer font-bold`} to={"/our-team"}>Our Team</Link>
                    <Link className={`text-lg ${scrollPos > 150 ? "text-black" : "text-white"} hover:text-blue-800 cursor-pointer font-bold`} to={"/events"}>Events</Link>
                    <Link className='bg-blue-700 text-white hover:bg-blue-800 px-4 py-2 text-center rounded-xl text-lg cursor-pointer font-bold' to={"/donor-registration"}>Donate</Link>
                </div>

                <div className='md:hidden'>
                    {isMenuClicked ? <X className='cursor-pointer' color='#1447e6' onClick={() => setIsMenuClicked(false)} /> : <Menu className='cursor-pointer' color={`${scrollPos > 150 ? "black" : "white"}`} onClick={() => setIsMenuClicked(true)} />}
                </div>
            </div>
            <div className={`flex flex-col w-full h-screen bg-white z-40 fixed justify-center items-center gap-20 transition-all duration-500 md:hidden ${isMenuClicked ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
                <Link className='text-lg text-gray-500 hover:text-blue-800 cursor-pointer font-bold' to={"/"} onClick={() => setIsMenuClicked(false)}>Home</Link>
                <Link className='text-lg text-gray-500 hover:text-blue-800 cursor-pointer font-bold' to={"/about"} onClick={() => setIsMenuClicked(false)}>About</Link>
                <Link className='text-lg text-gray-500 hover:text-blue-800 cursor-pointer font-bold' to={"/our-team"} onClick={() => setIsMenuClicked(false)}>Our Team</Link>
                <Link className='text-lg text-gray-500 hover:text-blue-800 cursor-pointer font-bold' to={"/events"} onClick={() => setIsMenuClicked(false)}>Events</Link>
                <Link className='bg-blue-700 text-white hover:bg-blue-800 px-4 py-2 text-center rounded-xl text-lg cursor-pointer font-bold' to={"/donor-registration"} onClick={() => setIsMenuClicked(false)}>Donate</Link>
            </div>
        </>
    );
}

export default Navbar;