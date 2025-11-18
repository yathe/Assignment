import React from "react";

const Footer = () => {
  return (
    <div className="flex md:flex-row flex-col-reverse items-center justify-between text-left w-full px-10">
      <div className="flex items-center gap-4">
        {/* Logo */}
        <img
          className="hidden md:block"
          src="https://upload.wikimedia.org/wikipedia/commons/a/ab/Logo_TV_2015.png"
          alt="logo"
          width="80"
        />

        <div className="hidden md:block h-7 w-px bg-gray-500/60"></div>

        <p className="py-4 text-center text-xs md:text-sm text-gray-500">
          Copyright 2025 © cillage All Right Reserved.
        </p>
      </div>

      {/* Social Icons */}
      <div className="flex items-center gap-3">
        <a href="#">
          <img
            src="https://cdn-icons-png.flaticon.com/512/124/124010.png"
            alt="facebook_icon"
            width="26"
          />
        </a>

        <a href="#">
          <img
            src="https://cdn-icons-png.flaticon.com/512/124/124021.png"
            alt="twitter_icon"
            width="26"
          />
        </a>

        <a href="#">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1384/1384063.png"
            alt="instagram_icon"
            width="26"
          />
        </a>
      </div>
    </div>
  );
};

export default Footer;
