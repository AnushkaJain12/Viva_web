import React from 'react'
import Card from './Card'

function CulturalCouncil() {
  return (
    <div className='relative bg-[url("https://d2tfnz5m7k1weq.cloudfront.net/BlueBg.webp")] bg-cover min-h-screen overflow-hidden'>
    <img src="https://d2tfnz5m7k1weq.cloudfront.net/DarkVioletCrissCross.webp" className ="w-full absolute  lg:h-[5%] h-[2%]" />

        <div className='flex flex-col justify-center items-center w-[100%] text-center mt-32'>
            <div className='text-center font-bold text-6xl'>Cultural Council</div>
                <div className='w-full flex justify-center items-center '> 
                <img src='https://d2tfnz5m7k1weq.cloudfront.net/line2.webp' /> 
                </div>

        </div>

        <img src="https://d2tfnz5m7k1weq.cloudfront.net/InstrumentL.webp" className="absolute hidden lg:block top-[45%] left-0" />
        <img src="https://d2tfnz5m7k1weq.cloudfront.net/GuitarR.webp" className="absolute hidden lg:block top-[45%] right-0" />

        <div className='flex mt-5 items-center justify-center gap-6 flex-col md:flex-row '>
        <Card 
         bgImage = 'https://d2tfnz5m7k1weq.cloudfront.net/Prateek.webp'
         Name= 'Prateek Lakhotia'
         role = 'General Secretary'

        />

        <Card 
         bgImage = 'https://d2tfnz5m7k1weq.cloudfront.net/Manasvi.webp'
         Name= 'Manasvi Sharma'
         role = 'Associate G.sec.'

        />

        <Card 
         bgImage = 'https://d2tfnz5m7k1weq.cloudfront.net/Samkit.webp'
         Name= 'Samkit Soni'
         role = 'Finance convenor'

        />
        </div>


        </div>
        
  )
}

export default CulturalCouncil