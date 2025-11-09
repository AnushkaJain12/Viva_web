import React from 'react'
import Card from './Card'

function FestHead() {
  return (
    <div className='relative bg-[url("https://d2tfnz5m7k1weq.cloudfront.net/PurpleBg.webp")] bg-cover min-h-screen overflow-hidden'>
    <img src="https://d2tfnz5m7k1weq.cloudfront.net/GreenCrissCross.webp" className ="w-full absolute  lg:h-[5%] h-[2%]" />

        <div className='flex flex-col justify-center items-center w-[100%] text-center mt-32'>
            <div className='text-center font-bold text-6xl'>Fest Head</div>
                <div className='w-full flex justify-center items-center '> 
                <img src='https://d2tfnz5m7k1weq.cloudfront.net/MentorLine.webp' /> 
                </div>

        </div>

        <img src="https://d2tfnz5m7k1weq.cloudfront.net/SpeakerL.webp" className="absolute hidden lg:block top-[45%] left-0" />
        <img src="https://d2tfnz5m7k1weq.cloudfront.net/SpeakerR.webp" className="absolute hidden lg:block top-[45%] right-0" />

        <div className='flex mt-5 items-center justify-center gap-6 flex-col md:flex-row '>
        <Card 
         bgImage = 'https://d2tfnz5m7k1weq.cloudfront.net/Subhanshu.webp'
         Name= 'Shubhanshu Singhal'
         role = ' FEST HEAD'

        />

        <Card 
         bgImage = 'https://d2tfnz5m7k1weq.cloudfront.net/Dhanesha.webp'
         Name= 'Ayush Dhanesha'
         role = ' FEST HEAD'

        />
        </div>


        </div>
        
  )
}

export default FestHead