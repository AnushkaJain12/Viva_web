import React from 'react';

function Card({
    bgImage ,
    Name ,
    role     
}) {
  return (
    <div>
      <div className="relative aspect-[100/133] lg:w-[21.6vw] sm:w-[60vw] w-[85vw] max-w-[400px] bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: `url(${bgImage})` }}>
        
        <div className="w-[100%] text-center absolute bottom-0 h-[35%] bg-[url('https://d2tfnz5m7k1weq.cloudfront.net/CardYellowBellowPattern.webp')] bg-center bg-cover">
        <div className='grid grid-flow-row place-items-center  w-[100%] pt-[1%] mt-[10%]'>
            <h2 className="w-[100%] text-center font-vetosansbold font-[900] text-[1.4rem]  xl:text-[1.75rem] lg:text-[1.5rem] sm:text-[1.4rem] ">{Name}</h2>
            <h3 className="w-[100%] text-center font-rfabb font-[400] text-[1.2rem] xl:text-[1.2rem] lg:text-[1.2rem] sm:text-[1rem] ">{role}</h3>
        </div>  
        </div>

        <div className="w-[30%] h-[11%] absolute top-0  right-0 text-center bg-[url('https://d2tfnz5m7k1weq.cloudfront.net/CardYellowTopPattern.webp')] bg-cover ">
        <div className="flex justify-evenly items-center h-[100%] w-[100%] ml-[5%]">
            <a href="mailto:shubhanshusinghal77@gmail.com">
            <img
            className="cursor-pointer w-[100%] h-auto"
            src="https://d2tfnz5m7k1weq.cloudfront.net/mail_heart_svgrepo.webp"
            alt="Email"
            />
            </a>

            <a  
            href="https://www.instagram.com/shubhanshu_singhal_?igsh=MWs0OGJ0Mm5yNTJmMA=="
            target="_blank"
            rel="noopener noreferrer"
            >
            <img
            src="https://d2tfnz5m7k1weq.cloudfront.net/vimeo_social_logo.webp"
            className="cursor-pointer w-[100%] h-auto"
            alt="Instagram"
            />
            </a>


        </div>

        </div>
      </div>
    </div>
  );
}

export default Card;
