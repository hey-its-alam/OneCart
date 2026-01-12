import React from 'react';
import { FaCircle } from "react-icons/fa";

const Hero = ({ heroData, heroCount, setHeroCount }) => {
  return (
    <div className="w-full md:w-[50%] h-auto relative flex flex-col justify-center pt-10 px-4">

      {/* TEXT CONTENT */}
      <div className="text-[#88d9ee] 
                      text-[22px] sm:text-[28px] md:text-[40px] lg:text-[55px] 
                      font-semibold 
                      leading-tight 
                      max-w-[90%] sm:max-w-[80%] md:max-w-[70%]">
        <p>{heroData.text1}</p>
        <p>{heroData.text2}</p>
      </div>

      {/* SLIDER DOTS */}
      <div className="flex items-center gap-3 mt-6 sm:mt-8 md:mt-10 lg:mt-12">

        <FaCircle
          className={`w-[12px] h-[12px] cursor-pointer transition-all ${
            heroCount === 0 ? "fill-orange-400 scale-110" : "fill-white"
          }`}
          onClick={() => setHeroCount(0)}
        />

        <FaCircle
          className={`w-[12px] h-[12px] cursor-pointer transition-all ${
            heroCount === 1 ? "fill-orange-400 scale-110" : "fill-white"
          }`}
          onClick={() => setHeroCount(1)}
        />

        <FaCircle
          className={`w-[12px] h-[12px] cursor-pointer transition-all ${
            heroCount === 2 ? "fill-orange-400 scale-110" : "fill-white"
          }`}
          onClick={() => setHeroCount(2)}
        />

        <FaCircle
          className={`w-[12px] h-[12px] cursor-pointer transition-all ${
            heroCount === 3 ? "fill-orange-400 scale-110" : "fill-white"
          }`}
          onClick={() => setHeroCount(3)}
        />

      </div>
    </div>
  );
};

export default Hero;
