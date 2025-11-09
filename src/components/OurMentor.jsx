import React from 'react'
import '../index.css';

function OurMentor() {
  return (
    <div className='bg-[url("https://d2tfnz5m7k1weq.cloudfront.net/GreenBg.webp")] bg-cover min-h-screen overflow-hidden'>
        <div className='flex flex-col justify-center items-center w-[100%] text-center mt-32'>
            <div className='text-center font-bold text-6xl'>Our Mentor</div>
            <div className='w-[100%] flex justify-center items-center '> <img src='https://d2tfnz5m7k1weq.cloudfront.net/MentorLine.webp' className='' /> </div>
        </div>

        <img src="https://d2tfnz5m7k1weq.cloudfront.net/InstrumentL.webp" className="absolute hidden lg:block top-[65%] left-0" />
        <img src="https://d2tfnz5m7k1weq.cloudfront.net/InstrumentR.webp" className="absolute hidden lg:block top-[65%] right-0" />

        <div className='grid place-items-center w-[100%]'>
            <img src="https://d2tfnz5m7k1weq.cloudfront.net/OurMentors.webp" className="p-[2%] pl-[8%] hidden md:block" />
            <img src="https://d2tfnz5m7k1weq.cloudfront.net/OurTeamsMentorMobile.webp" className="block md:hidden px-[7%] w-[100%]" />
            <img src="https://d2tfnz5m7k1weq.cloudfront.net/OurTeamsMentorTextMobile.webp" className="block md:hidden px-[5%] w-[100%] h-[100%]" />
        </div>

        <div className="w-[100%] flex items-center text-center flex-wrap justify-center p-[2%]">
            <h3 className="font-vetosans font-[400] text-[1.375rem] w-[64%] mb-5 sm:mb-0">
            Our Mentors: Ajay Raj, Prathmesh, Manas, Vansh, Harsh, Mridul, Vipul, Vuuren, Aviral, Nehal, Pushpak, Shaambhavi
            </h3>
            </div>
    </div>
  )
}

export default OurMentor