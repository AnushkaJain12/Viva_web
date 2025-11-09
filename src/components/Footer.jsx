import React from "react";

function Footer() {
  return (
    <div className="relative bg-[url('https://d2tfnz5m7k1weq.cloudfront.net/FooterBackground.webp')]  bg-cover bg-no-repeat px-6 py-10 md:px-16 md:py-14 text-black font-vetosans overflow-hidden">
 
      <div className="flex flex-col md:flex-row justify-between items-center gap-8 w-full mt-5">

        {/* Left Section */}
        <div className="flex flex-col items-center md:items-start space-y-4">
          <img
            src="https://d2tfnz5m7k1weq.cloudfront.net/VivacityLogo.webp"
            className=" w-64 lg:w-full"
            alt="Vivacity Logo"
          />

          <p className="text-sm  md:text-xl font-semibold tracking-wide">
            <span className="font-medium">Developed By </span>
            <a
              href="https://gdg.community.dev/gdg-on-campus-the-lnm-institute-of-information-technology-jaipur-india/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
            >
              <img
                src="https://d2tfnz5m7k1weq.cloudfront.net/gdglogo.webp"
                className="w-6 h-auto"
                alt="GDG Logo"
              />
              GDG on Campus, LNMIIT
            </a>
          </p>

          <p className="text-sm md:text-xl font-semibold tracking-wide">
            <span className="font-medium">Designed by</span> Vivacity. All rights reserved.
          </p>
        </div>

        {/* Right Section */}
        <div className="flex flex-col items-center md:items-end space-y-4 w-full md:w-auto">
          {/* Social Icons */}
          <div className="flex space-x-5 md:space-x-6">
            <a
              href="https://www.facebook.com/Vivacity.LNMIIT"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://d2tfnz5m7k1weq.cloudfront.net/facebookLogo.webp"
                alt="Facebook"
                className="w-3 md:w-3 cursor-pointer hover:opacity-80 transition"
              />
            </a>

            <a
              href="https://x.com/VivacityLNMIIT"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://d2tfnz5m7k1weq.cloudfront.net/twitterLogo.webp"
                alt="Twitter"
                className="w-6 md:w-8 h-auto cursor-pointer hover:opacity-80 transition"
              />
            </a>

            <a
              href="https://www.instagram.com/vivacity_lnmiit/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://d2tfnz5m7k1weq.cloudfront.net/instagramLogo.webp"
                alt="Instagram"
                className="w-6 md:w-8 h-auto cursor-pointer hover:opacity-80 transition"
              />
            </a>
          </div>

          {/* Navigation Links */}
          <div className="flex gap-4 md:gap-6">
            <a
              href="/"
              className="text-sm md:text-xl font-bold hover:underline"
            >
              Home
            </a>
            <a
              href="/Sponsors"
              className="text-sm md:text-xl font-bold hover:underline"
            >
              Sponsors
            </a>
            <a
              href="/events"
              className="text-sm md:text-xl font-bold hover:underline"
            >
              Events
            </a>
            <a
              href="/OurTeam"
              className="text-sm md:text-xl font-bold hover:underline"
            >
              The Team
            </a>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col items-center md:items-end space-y-1 text-sm md:text-xl">
            <p className="font-medium">For further queries,</p>
            <p className="font-bold">Ayush Dhanesha: +91 9998523792</p>
            <p className="font-bold">Shubhanshu Singhal: +91 8949024851</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
