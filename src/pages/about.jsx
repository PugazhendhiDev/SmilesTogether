import React from 'react';
import FullLogo from "../assets/fullLogo.png";
import Deliciaa from "../assets/BoardMembers/Deliciaa.jpg";
import Ragavi from "../assets/BoardMembers/Ragavi.jpg";
import Pugazhendhi from "../assets/BoardMembers/Pugazhendhi.jpg";
import Nithya from "../assets/BoardMembers/Nithya.jpg";
import Pream from "../assets/BoardMembers/Pream.jpg";
import Niraimathy from "../assets/BoardMembers/Niraimathy.jpg";
import Preethi from "../assets/BoardMembers/Preethi.jpg";

function About() {
    const BoardMembers = [
        { Name: "Delicia", Role: "Mentor", Image: Deliciaa },
        { Name: "V Ragavi Raksha", Role: "Founder & Managing Director", Image: Ragavi },
        { Name: "Pugazhendhi D", Role: "President & Co-Founder", Image: Pugazhendhi },
        { Name: "Nithyasree Satish", Role: "Vice-President & Secretary", Image: Nithya },
        { Name: "Preamkumar A", Role: "Treasurer & Finance Head", Image: Pream },
        { Name: "Niraimathy Marthandan", Role: "Operations Head & Program Manager", Image: Niraimathy },
        { Name: "Preethi Shree R P", Role: "Media & Communications Head", Image: Preethi }
    ];

    return (
        <div className='flex flex-col w-full min-h-screen h-full justify-start items-center'>
            <div className='bg-gradient-to-br from-blue-100 to-green-100 flex flex-col gap-4 w-full min-h-screen h-full justify-start items-center pt-20 pb-20 px-4 md:px-10'>
                <h1 className="hide py-10 text-2xl md:text-5xl text-blue-700 text-center font-bold">
                    Smiles Together Organisation
                </h1>

                <div className='hide w-full max-w-[55.5rem] h-full md:h-[500px] bg-white overflow-hidden rounded-2xl'>
                    <img className="w-full h-full object-contain p-10" src={FullLogo} alt="Smiles Together Logo" />
                </div>

                <div className="hide flex gap-4 flex-col bg-neutral-100 justify-center items-start md:px-10 px-4 py-10 w-full max-w-[55.5rem] h-full md:h-[500px] rounded-2xl">
                    <h1 className="hide text-2xl text-blue-700 font-bold">Who We Are</h1>
                    <p className='hide'>
                        SmilesTogether is a student-led initiative founded by five passionate individuals who believe in the power of unity, compassion, and innovation. Our purpose is simple yet powerful – to stand together and serve society in every possible way.
                    </p>
                    <p className='hide'>
                        By blending on-ground service with technology-driven solutions, we aim to create meaningful impact and ensure that no individual is left without support, care, or a reason to smile.
                    </p>
                    <h1 className="hide text-2xl text-blue-700 font-bold">What We Do:</h1>
                    <ul className="list-disc list-inside space-y-1">
                        <li className='hide'>Community Service</li>
                        <li className='hide'>Technology for Good</li>
                        <li className='hide'>Empowerment Programs</li>
                        <li className='hide'>Awareness Campaigns</li>
                        <li className='hide'>Compassionate Support</li>
                    </ul>
                </div>

                <h1 className="hide text-2xl md:text-4xl text-blue-700 font-bold mt-10 mb-10 text-center">
                    Our Board Members
                </h1>

                <div className="flex gap-4 flex-wrap justify-center items-start">
                    {BoardMembers.map((member, index) => (
                        <div className='hide'>
                            <div
                                key={index}
                                className="flex flex-col justify-between items-center bg-neutral-100 rounded-2xl p-4 shadow-md hover:shadow-xl transition-all transform hover:scale-105 w-[250px] h-[330px]"
                            >
                                <img
                                    src={member.Image || "https://via.placeholder.com/250x250"}
                                    alt={member.Name}
                                    className="w-full h-[230px] object-cover rounded-xl"
                                />
                                <div className="text-center mt-4">
                                    <h2 className="text-lg font-semibold text-blue-700">{member.Name}</h2>
                                    <p className="text-gray-600 text-sm">{member.Role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="w-full text-center px-4 py-20 border-2 border-transparent border-b-blue-700">
                <h1 className="hide bg-gradient-to-br from-blue-700 to-green-700 text-3xl md:text-4xl font-bold text-transparent bg-clip-text p-4">
                    Why SmilesTogether?
                </h1>
                <p className="hide mt-4 bg-gradient-to-br from-blue-700 to-green-700 text-lg md:text-xl text-transparent bg-clip-text">
                    Because every act of kindness matters. Because smiles are universal.
                </p>
                <p className="hide mt-4 bg-gradient-to-br from-blue-700 to-green-700 text-lg md:text-xl text-transparent bg-clip-text">
                    Because with compassion + technology, together, we can create sustainable impact.
                </p>
            </div>
        </div>
    );
}

export default About;
