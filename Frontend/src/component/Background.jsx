import React from 'react'
import { FaCircle } from "react-icons/fa";
import img1 from "../assets/c1.jpg";
import img2 from "../assets/c2.jpg";
import img3 from "../assets/c3.jpg";
import img4 from "../assets/c4.jpg";

const Background = ({heroCount}) => {
  
  if(heroCount===0){
        return <img src={img1} alt="" className='w-[50%] h-[100%] object-cover '/>
  }
  else if(heroCount===1){
         return <img src={img2} alt="" className='w-[50%] h-[100%] object-cover '/>
  }

   else if(heroCount===2){
         return <img src={img3} alt="" className='w-[50%] h-[100%] object-cover '/>
  }
    else if(heroCount===3){
         return <img src={img4} alt="" className='w-[50%] h-[100%] object-cover '/>
  }
  
}

export default Background