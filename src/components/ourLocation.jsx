import React from 'react';
import { MapPin } from 'lucide-react';

function OurLocation() {
    return (
        <div className='py-20 bg-white w-full h-screen flex flex-col gap-4 justify-center items-center'>
            <div className="container mx-auto px-4 flex flex-col justify-center items-center">
                <h2 className="hide text-3xl text-center md:text-4xl font-bold mb-4 flex gap-2 justify-center items-center">
                    <div className='p-4 bg-gradient-to-br from-blue-300 to-green-300 rounded-full'><MapPin className='animate-pulse' size={30} color='white' /></div><span>Where We Are</span>
                </h2>
            </div>
            <div className='hide'>
                <div className='overflow-hidden border-2 border-gray-300 hover:scale-105 hover:shadow-2xl transition-transform duration-300 rounded-xl'>
                    <iframe className='w-full h-screen md:w-[700px] md:h-[500px]' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15547.148680430846!2d80.05168039494717!3d13.049214950077788!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a528a4853d87745%3A0x6c6e3898a8ee32e4!2sThirumazhisai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1760880019011!5m2!1sen!2sin" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                </div>
            </div>
        </div>
    );
}

export default OurLocation;