import React from 'react';

function Title({ text1, text2 }) {
  return (
    <div className="flex items-center justify-center text-center mb-4">
      <p className="text-[24px] sm:text-[30px] md:text-[40px] lg:text-[48px] font-semibold text-blue-100">
        {text1} <span className="text-[#a5faf7]">{text2}</span>
      </p>
    </div>
  );
}

export default Title;
