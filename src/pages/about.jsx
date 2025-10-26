import React from 'react';

function About() {
    return (
        <div className='flex flex-col w-full min-h-screen h-full justify-start items-center'>
            <div className='bg-gradient-to-br from-blue-100 to-green-100 flex flex-col gap-4 w-full min-h-screen h-full justify-start items-center pt-20 pb-20 px-4 md:px-10'>
                <h1 className="hide py-10 text-2xl md:text-5xl text-blue-700 text-center font-bold">Smiles Together Organisation</h1>

                <div className='hide w-full max-w-[55.5rem] h-full md:h-[500px] bg-white overflow-hidden rounded-2xl'>
                    <img className="w-full h-full object-contain" src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c" />
                </div>

                <div className="hide flex gap-4 flex-col bg-neutral-100 justify-center items-start md:px-10 px-4 py-10 w-full max-w-[55.5rem] h-full md:h-[500px] rounded-2xl">
                    <h1 className="hide text-2xl text-blue-700 font-bold">Who We Are</h1>
                    <p className='hide'>SmilesTogether is a student-led initiative founded by five passionate individuals who believe in the power of unity, compassion, and innovation. Our purpose is simple yet powerful – to stand together and serve society in every possible way.</p>
                    <p className='hide'>By blending on-ground service with technology-driven solutions, we aim to create meaningful impact and ensure that no individual is left without support, care, or a reason to smile.</p>
                    <h1 className="hide text-2xl text-blue-700 font-bold">What We Do:</h1>
                    <ul className="list-disc list-inside space-y-1">
                        <li className='hide'>Community Service: Engage in on-ground initiatives to support those in need.</li>
                        <li className='hide'>Technology for Good: Develop innovative tech solutions to address social challenges.</li>
                        <li className='hide'>Empowerment Programs: Organize workshops and activities to uplift and educate communities.</li>
                        <li className='hide'>Awareness Campaigns: Spread knowledge on important social issues to create lasting impact.</li>
                        <li className='hide'>Compassionate Support: Provide care, resources, and encouragement to bring smiles to everyone.</li>
                    </ul>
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