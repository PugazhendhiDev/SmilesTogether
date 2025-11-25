import React, { useState } from 'react';
import bg from "../assets/bg.jpg";
import { Heart, Leaf, Lightbulb, Shield, Users } from 'lucide-react';
import GiftASmile from '../components/giftASmile';
import OurLocation from '../components/ourLocation';

function Home() {
    const [imageLoaded, setImageLoaded] = useState(false);

    const images = ["https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=400&fit=crop", "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=400&fit=crop", "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=400&h=400&fit=crop", "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=400&h=400&fit=crop"];

    const duplicatedImages = [...images, ...images];

    const coreValues = [
        { icon: <Heart size={30} color="white" />, title: "Compassion", text: "Every life matters" },
        { icon: <Users size={30} color="white" />, title: "Unity", text: "Together we are stronger" },
        { icon: <Lightbulb size={30} color="white" />, title: "Innovation", text: "Technology for social good" },
        { icon: <Shield size={30} color="white" />, title: "Transparency", text: "Service with trust and honesty" },
        { icon: <Leaf size={30} color="white" />, title: "Sustainability", text: "Long-term solutions for lasting smiles" },
    ];

    return (
        <div className='flex flex-col w-full min-h-screen h-full justify-start items-center'>
            <div className='relative w-full h-screen'>
                <img
                    src={bg}
                    alt="background"
                    className='absolute top-0 left-0 w-full h-full object-cover z-0'
                    onLoad={() => setImageLoaded(true)}
                />

                <div className={`relative z-10 flex justify-center items-center h-full text-center ${imageLoaded ? "bg-linear-to-t from-white/15 to-black/80" : "bg-black"}`}>
                    <div className='w-full md:w-3xl px-2 text-center flex flex-col gap-4 justify-center items-center'>
                        <h1 className="hide text-5xl sm:text-6xl md:text-9xl font-extrabold text-white">SMILES</h1>
                        <h1 className="hide text-5xl sm:text-6xl md:text-9xl font-extrabold text-blue-300">TOGETHER</h1>
                        <p className='hide text-2xl text-white font-bold'>Where Every Smile Counts</p>
                        <p className='hide text-xl text-gray-300'>A student-led initiative standing together to serve society through compassion, unity, and innovation. Join us in creating sustainable happiness for all.</p>
                        <div className='flex flex-wrap justify-center items-center gap-4'>
                            <div className='hide'>
                                <button
                                    onClick={() => alert("Thanks for helping!")}
                                    className='px-4 py-2 bg-blue-700 border-2 border-blue-700 text-lg text-white flex justify-center items-center gap-2 cursor-pointer rounded-xl
                    hover:bg-blue-800 hover:border-blue-800'
                                >
                                    <Users /> <p>Become a Volunteer</p>
                                </button>
                            </div>
                            <div className='hide'>
                                <button
                                    onClick={() => alert("Thanks for helping!")}
                                    className='px-4 h-12 bg-white border-2 border-gray-500 text-lg text-black flex justify-center items-center gap-2 cursor-pointer rounded-xl
                    hover:bg-blue-800 hover:text-white hover:border-blue-800'
                                >
                                    <Heart />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className='px-4 py-20 bg-linear-to-br from-blue-100 to-green-100 w-full flex flex-col gap-4 justify-start items-center text-center'>
                <div className="container mx-auto px-4 mb-12">
                    <h2 className="hide text-3xl md:text-4xl font-bold text-center mb-4">Our Vision & Mission</h2>
                </div>
                <div className='hide w-full p-6 md:w-3xl bg-white border-2 border-gray-300 flex flex-col justify-center items-center text-center rounded-xl'>
                    <h1 className='text-xl text-blue-700 mb-3 font-bold'>Vision</h1>
                    <p>To build a compassionate society where kindness and technology come together to uplift lives and create sustainable happiness for all.</p>
                </div>
                <div className="hide w-full p-6 md:w-3xl bg-white border-2 border-gray-300 flex flex-col justify-center rounded-xl">
                    <h1 className="text-xl text-green-700 font-bold mb-3 text-center">Mission</h1>
                    <ul className="list-disc text-gray-700 text-base text-left space-y-2 mx-6">
                        <li>Initiate and support projects addressing food, health, education, and wellbeing.</li>
                        <li>Leverage technology and digital platforms for transparency and efficiency.</li>
                        <li>Create a student chapter network across colleges, united under one identity.</li>
                        <li>Provide any help, in any possible way – be it physical or digital.</li>
                    </ul>
                </div>
                <div className="container mx-auto px-4 mt-12">
                    <h2 className="hide text-3xl md:text-4xl font-bold text-center mb-4">Our Core Values</h2>
                    <p className="hide text-center text-gray-500 max-w-2xl mx-auto">
                        The principles that guide every action we take
                    </p>
                </div>
                <div className="w-full max-w-5xl mx-auto pt-10 pb-10 md:p-10 md:pb-20 flex flex-wrap justify-center items-center gap-6 md:gap-8 overflow-hidden">
                    {coreValues.map((item, i) => (
                        <div key={i} className="hide">
                            <div className="py-6 w-40 md:w-44 h-52 bg-white border-2 border-gray-300 rounded-xl 
                      flex flex-col gap-2 justify-start items-center text-center
                      transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg md:hover:shadow-2xl transform-gpu">
                                <div className="p-4 bg-linear-to-br from-blue-300 to-green-300 flex justify-center items-center rounded-full">
                                    {item.icon}
                                </div>
                                <h1 className="text-lg font-semibold">{item.title}</h1>
                                <p className="text-gray-500 px-2">{item.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="w-full h-screen flex flex-col justify-center items-center py-20 bg-gray-100">
                <div className="container mx-auto px-4 mb-12">
                    <h2 className="hide text-3xl md:text-4xl font-bold text-center mb-4">Our Work in Action</h2>
                    <p className="hide text-center max-w-2xl mx-auto">
                        See the smiles we've created together through our community service initiatives
                    </p>
                    <p className='hide text-red-700 text-center'>Will be in action soon</p>
                </div>

                <div className="hide overflow-hidden relative w-full py-10">
                    <div className="flex gap-6 min-w-max animate-scroll hover:pause">
                        {duplicatedImages.map((image, index) => (
                            <div
                                key={index}
                                className="shrink-0 w-72 h-48 md:w-96 md:h-64 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                            >
                                <img
                                    src={image}
                                    alt={`Community work ${index + 1}`}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        ))}
                    </div>
                    <div className="absolute inset-y-0 left-0 w-32 bg-linear-to-r from-gray-100 to-transparent pointer-events-none" />
                    <div className="absolute inset-y-0 right-0 w-32 bg-linear-to-l from-gray-100 to-transparent pointer-events-none" />
                </div>
            </div>

            <GiftASmile />

            <OurLocation />
        </div>
    );
}

export default Home;