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
                        <svg className='hide h-16 md:h-30 pl-2 pr-2' xmlns="http://www.w3.org/2000/svg" viewBox="0 10.079999923706055 139.3800048828125 41.190006256103516" data-asc="1.0087890625"><defs /><g className='text-animation text-white' fill="#ffffff"><g transform="translate(0, 0)"><path d="M22.63 22.88L13.09 22.88L13.09 19.95Q13.09 17.90 12.72 17.33Q12.35 16.77 11.50 16.77Q10.57 16.77 10.10 17.53Q9.62 18.29 9.62 19.82Q9.62 21.80 10.16 22.80Q10.67 23.80 13.06 25.22Q19.92 29.30 21.70 31.91Q23.49 34.52 23.49 40.33Q23.49 44.56 22.50 46.56Q21.51 48.56 18.68 49.91Q15.84 51.27 12.08 51.27Q7.96 51.27 5.04 49.71Q2.12 48.14 1.22 45.73Q0.32 43.31 0.32 38.87L0.32 36.28L9.86 36.28L9.86 41.09Q9.86 43.31 10.27 43.95Q10.67 44.58 11.69 44.58Q12.72 44.58 13.22 43.77Q13.72 42.97 13.72 41.38Q13.72 37.89 12.77 36.82Q11.79 35.74 7.96 33.23Q4.13 30.69 2.88 29.54Q1.64 28.39 0.82 26.37Q0 24.34 0 21.19Q0 16.65 1.16 14.55Q2.32 12.45 4.91 11.27Q7.50 10.08 11.16 10.08Q15.16 10.08 17.98 11.38Q20.80 12.67 21.72 14.64Q22.63 16.60 22.63 21.31L22.63 22.88ZM58.42 10.91L58.42 50.44L49.44 50.44L49.44 23.75L45.85 50.44L39.48 50.44L35.69 24.37L35.69 50.44L26.71 50.44L26.71 10.91L40.01 10.91Q40.60 14.48 41.26 19.31L42.68 29.37L45.02 10.91L58.42 10.91ZM72.83 10.91L72.83 50.44L62.55 50.44L62.55 10.91L72.83 10.91ZM87.23 10.91L87.23 42.53L93.48 42.53L93.48 50.44L76.95 50.44L76.95 10.91L87.23 10.91ZM95.97 10.91L113.11 10.91L113.11 18.82L106.25 18.82L106.25 26.32L112.67 26.32L112.67 33.84L106.25 33.84L106.25 42.53L113.79 42.53L113.79 50.44L95.97 50.44L95.97 10.91ZM138.53 22.88L128.98 22.88L128.98 19.95Q128.98 17.90 128.61 17.33Q128.25 16.77 127.39 16.77Q126.46 16.77 125.99 17.53Q125.51 18.29 125.51 19.82Q125.51 21.80 126.05 22.80Q126.56 23.80 128.96 25.22Q135.82 29.30 137.60 31.91Q139.38 34.52 139.38 40.33Q139.38 44.56 138.39 46.56Q137.40 48.56 134.57 49.91Q131.74 51.27 127.98 51.27Q123.85 51.27 120.94 49.71Q118.02 48.14 117.11 45.73Q116.21 43.31 116.21 38.87L116.21 36.28L125.76 36.28L125.76 41.09Q125.76 43.31 126.16 43.95Q126.56 44.58 127.59 44.58Q128.61 44.58 129.11 43.77Q129.61 42.97 129.61 41.38Q129.61 37.89 128.66 36.82Q127.69 35.74 123.85 33.23Q120.02 30.69 118.77 29.54Q117.53 28.39 116.71 26.37Q115.89 24.34 115.89 21.19Q115.89 16.65 117.05 14.55Q118.21 12.45 120.80 11.27Q123.39 10.08 127.05 10.08Q131.05 10.08 133.87 11.38Q136.69 12.67 137.61 14.64Q138.53 16.60 138.53 21.31L138.53 22.88Z" /></g></g></svg>
                        <svg className='hide h-16 md:h-30 pl-2 pr-2' xmlns="http://www.w3.org/2000/svg" viewBox="0 10.079999923706055 194.33999633789062 41.190006256103516" data-asc="1.0087890625"><defs /><g className='text-animation text-blue-300' fill="#8ec5ff"><g transform="translate(0, 0)"><path d="M22.46 10.91L22.46 18.82L16.36 18.82L16.36 50.44L6.08 50.44L6.08 18.82L0 18.82L0 10.91L22.46 10.91ZM48.29 34.06Q48.29 40.01 48.01 42.49Q47.73 44.97 46.25 47.02Q44.78 49.07 42.26 50.17Q39.75 51.27 36.40 51.27Q33.23 51.27 30.70 50.23Q28.17 49.19 26.64 47.12Q25.10 45.04 24.80 42.60Q24.51 40.16 24.51 34.06L24.51 27.29Q24.51 21.34 24.79 18.86Q25.07 16.38 26.55 14.33Q28.03 12.28 30.54 11.18Q33.06 10.08 36.40 10.08Q39.58 10.08 42.10 11.12Q44.63 12.16 46.17 14.23Q47.71 16.31 48.00 18.75Q48.29 21.19 48.29 27.29L48.29 34.06M38.01 21.07Q38.01 18.31 37.71 17.54Q37.40 16.77 36.45 16.77Q35.64 16.77 35.22 17.40Q34.79 18.02 34.79 21.07L34.79 39.53Q34.79 42.97 35.07 43.77Q35.35 44.58 36.38 44.58Q37.43 44.58 37.72 43.65Q38.01 42.72 38.01 39.23L38.01 21.07ZM75.71 25.46L65.43 25.46L65.43 21.88Q65.43 18.48 65.14 17.63Q64.84 16.77 63.75 16.77Q62.79 16.77 62.45 17.50Q62.11 18.24 62.11 21.26L62.11 40.23Q62.11 42.90 62.45 43.74Q62.79 44.58 63.82 44.58Q64.94 44.58 65.34 43.63Q65.75 42.68 65.75 39.92L65.75 35.23L63.67 35.23L63.67 29.22L75.71 29.22L75.71 50.44L69.24 50.44L68.29 47.61Q67.24 49.44 65.64 50.35Q64.04 51.27 61.87 51.27Q59.28 51.27 57.02 50.01Q54.76 48.75 53.59 46.90Q52.42 45.04 52.12 43.01Q51.83 40.97 51.83 36.89L51.83 25.15Q51.83 19.48 52.44 16.92Q53.05 14.36 55.94 12.22Q58.84 10.08 63.43 10.08Q67.94 10.08 70.92 11.94Q73.90 13.79 74.80 16.35Q75.71 18.90 75.71 23.75L75.71 25.46ZM79.69 10.91L96.83 10.91L96.83 18.82L89.97 18.82L89.97 26.32L96.39 26.32L96.39 33.84L89.97 33.84L89.97 42.53L97.51 42.53L97.51 50.44L79.69 50.44L79.69 10.91ZM120.51 10.91L120.51 18.82L114.40 18.82L114.40 50.44L104.13 50.44L104.13 18.82L98.05 18.82L98.05 10.91L120.51 10.91ZM146.48 10.91L146.48 50.44L136.21 50.44L136.21 33.84L133.13 33.84L133.13 50.44L122.85 50.44L122.85 10.91L133.13 10.91L133.13 25.05L136.21 25.05L136.21 10.91L146.48 10.91ZM150.61 10.91L167.75 10.91L167.75 18.82L160.89 18.82L160.89 26.32L167.31 26.32L167.31 33.84L160.89 33.84L160.89 42.53L168.43 42.53L168.43 50.44L150.61 50.44L150.61 10.91ZM171.39 10.91L178.66 10.91Q185.94 10.91 188.51 11.47Q191.09 12.04 192.71 14.34Q194.34 16.65 194.34 21.70Q194.34 26.32 193.19 27.91Q192.04 29.49 188.67 29.81Q191.72 30.57 192.77 31.84Q193.82 33.11 194.08 34.17Q194.34 35.23 194.34 40.01L194.34 50.44L184.79 50.44L184.79 37.30Q184.79 34.13 184.29 33.37Q183.79 32.62 181.67 32.62L181.67 50.44L171.39 50.44L171.39 10.91M181.67 17.68L181.67 26.46Q183.40 26.46 184.09 25.99Q184.79 25.51 184.79 22.90L184.79 20.73Q184.79 18.85 184.12 18.26Q183.45 17.68 181.67 17.68Z" /></g></g></svg>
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