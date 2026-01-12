import React, { useContext, useEffect, useState } from 'react';
import Title from './Title';
import { shopDataContext } from '../context/ShopContext';

import Card from './Card';

const LatestCollection = () => {
    let {products}=useContext(shopDataContext)
    let [latestProducts,setLatestProducts]=useState([])

    useEffect(()=>{
        setLatestProducts(products.slice(0,8));

    },[products])
  return (
    <div className="w-full py-6 flex flex-col items-center text-center">

      {/* Title */}
      <Title text1={"LATEST"} text2={"COLLECTION"} />

      {/* Subtitle */}
      <p className="max-w-[90%] sm:max-w-[70%] md:max-w-[50%] 
                    text-[12px] sm:text-[14px] md:text-[18px] lg:text-[20px] 
                    text-blue-100 mt-2">
        Step Into Style - New Collection Dropping This Season!
      </p>
      <div className='w-[100%] h-[50%] mt-[30px] flex items-center justify-center flex-wrap gap-[50px]'>
        {
            latestProducts.map((item,index)=>(
                <Card key={index} name={item.name} image={item.image1} id={item._id} price={item.price}/>
            ))
        }
        </div>

    </div>
  );    
};

export default LatestCollection;
