import React from 'react';

function Volunteer() {
    return (
        <div className='flex flex-col w-full min-h-screen h-full justify-start items-center'>
            <div className='bg-linear-to-br from-blue-100 to-green-100 flex flex-col gap-4 w-full min-h-screen h-full justify-start items-center pt-20 pb-20 px-4 md:px-10'>
                <h1 className="hide py-10 text-2xl md:text-5xl text-blue-700 text-center font-bold">
                    Smiles Together Organisation
                </h1>

                <iframe className='w-full h-screen' src="https://docs.google.com/forms/d/e/1FAIpQLSe1rick_8IZvjcV8mLcTA-ZBc17MM0c7QoiJxWLVwWL4Y1x_A/viewform?embedded=true" frameborder="0" marginheight="0" marginwidth="0">Loading…</iframe>
            </div>
        </div>
    );
}

export default Volunteer;