{/*import React, { useContext, useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { shopDataContext } from '../context/ShopContext'
import { FaStar } from "react-icons/fa";
import { FaStarHalfAlt } from "react-icons/fa";
import RelatedProduct from '../component/RelatedProduct';
import UserContext from '../context/UserContext';

const ProductDetail = () => {

  // FIXED useParams()
  let { productId } = useParams();

  let { products, currency,addtoCart } = useContext(shopDataContext);

  let [productData, setProductData] = useState(null);
  

  const [image, setImage] = useState('');
  const [image1, setImage1] = useState('');
  const [image2, setImage2] = useState('');
  const [image3, setImage3] = useState('');
  const [image4, setImage4] = useState('');
  const [size, setSize] = useState('');

  const fetchProductData = () => {
   products.map((item)=>{
    if(item._id===productId){
        setProductData(item)
        console.log(item)
        setImage1(item.image1)
        setImage2(item.image2)
        setImage3(item.image3)
        setImage4(item.image4)
        setImage(item.image1)
        return null;
    }
   })
  };

  useEffect(()=>{
    fetchProductData();
  },[productId,products])

  // FETCH AUTOMATICALLY
  useEffect(() => {
  
      fetchProductData();
    
  }, [productId,products ]);


  return productData ? (
    <div>
        <div className='w-[99vw]  h-[130vh] md:h-[100vh] bg-gradient-to-l from-[#141414] to-[#0c2025] flex items-center justify-start flex-col lg:flex-row gap-[20px]'>
            <div className='lg:w-[50vw] md:w-[90vw] lg:h-[90vh] h-[50vh] mt-[70px] flex items-center justify-center md:gap-[10px] gap-[30px] flex-col-reverse lg:flex-row'>
                <div className='lg:w-[20%] md:w=[80%] h-[10%] lg:h-[80%] flex items-center justify-center gap-[50px] lg:gap-[20px] lg:flex-col flex-wrap'>
                    <div className='md:w-[100px] w-[50px] h-[50px] md:h-[110px] bg-slate-300 border-[1px] border-[#80808049] rounded-md'>
                        <img src={image1} alt="" className='w-[100%] h-[100%] cursor-pointer rounded-md' onClick={() => setImage(image1)} />
                    </div>

                    <div className='md:w-[100px] w-[50px] h-[50px] md:h-[110px] bg-slate-300 border-[1px] border-[#80808049] rounded-md'>
                        <img src={image2} alt="" className='w-[100%] h-[100%] cursor-pointer rounded-md' onClick={() => setImage(image2)} />
                    </div>

                    <div className='md:w-[100px] w-[50px] h-[50px] md:h-[110px] bg-slate-300 border-[1px] border-[#80808049] rounded-md'>
                        <img src={image3} alt="" className='w-[100%] h-[100%] cursor-pointer rounded-md' onClick={() => setImage(image3)} />
                    </div>

                    <div className='md:w-[100px] w-[50px] h-[50px] md:h-[110px] bg-slate-300 border-[1px] border-[#80808049] rounded-md'>
                        <img src={image4} alt="" className='w-[100%] h-[100%] cursor-pointer rounded-md' onClick={() => setImage(image4)}/>
                    </div>

                </div>
                <div className='lg:w-[60%] w-[80%] lg:h-[78%] h-[70%] border-[1px] border-[#80808049] rounded-md overflow-hidden'>
                    <img src={image} alt="" className='w-[100%] lg:h-[100%] h-[100%] text-[30px] text-white text-center rounded-md object-fill' />
                </div>
            </div>
            <div className='lg:w-[50vw] w-[100vw] lg:h-[75vh] h-[40vh] lg:mt-[80px] flex items-start justify-start flex-col py-[20px] px-[30px] md:pb-[20px] md:pl-[20px] lg:pl-[0px] lg:px-[0px] lg:py-[0px] gap-[10px]'>
                <h1 className='text-[40px] font-semibold text-[aliceblue]'>{productData.name.toUpperCase()}</h1>
                    <div className='flex items-center gap-1'>
                        <FaStar className='text-[20px] fill-[#FFD700]' />
                         <FaStar className='text-[20px] fill-[#FFD700]' />
                          <FaStar className='text-[20px] fill-[#FFD700]' />
                           <FaStar className='text-[20px] fill-[#FFD700]' />
                            <FaStarHalfAlt className='text-[20px] fill-[#FFD700]' />
                            <p className='text-[18px] font-semibold pl-[5px] text-[white]'>(124)</p>
                            
                    </div>
                    <p className='text-[30px] font-semibold pl-[5px] text-white'>{currency} {productData.price}</p>
                    <p className='w-[80%] md:w-[60%] text-[20px] font-semibold pl-[5px] text-[white]'>{productData.description} and stylish, breathable cotton shirt with a modern slim fit. Easy to wash, super comfortable, and designed for effortless style</p>
                    <div className=' flex flex-col gap-[10px] my-[10px]'>
                        <p className='text-[25px] font-semibold pl-[5px] text-[white]'>Select Size</p>
                     <div className='flex gap-2'>
                            {
                                productData.sizes.map((item, index) => (
                                    <button 
                                        key={index}
                                        className={`border py-2 px-4 bg-slate-300 rounded-md ${item === size ? 'bg-black text-[#2f97f1] text-[20px]' : ''}`}
                                        onClick={() => setSize(item)}
                                    >   
                                        {item}
                                    </button>
                                ))
                            }
                        </div>
                        <button className='text-[16px] active:bg-slate-500 cursor-pointer bg-[#495b61c9] py-[15px] rounded-2xl mt-[10px] border-[1px] border-[#80808049] text-white shadow-md shadow-black' onClick={()=>addtoCart(productData._id,size)}>
                                Add to Cart
                        </button>

                    </div>
                    <div className='w-[90%] h-[1px] bg-slate-700'></div>
                    <div className='w-[80%] text-[16px] text-white'>
                        <p>100% Original Product.</p>
                        <p>Cash on delivery is available on this products</p>
                        <p>East return add exchange policy within 7 days</p>
                    </div>
            </div>



        </div>

        <div className='w-[100%]  min-h-[70vh] bg-gradient-to-l from-[#141414] to-[#0c2025] flex items-start justify-start flex-col overflow-x-hidden'>
            <div className='flex px-[20px] mt-[90px] lg:ml-[80px] ml-[0px] lg:mt-[0px] '>
                <p className='border px-5 py-3 text-sm text-white'>Description</p>
                <p className='border px-5 py-3 text-sm text-white'>Reviews (124)</p>
            </div>
            <div className='w-[80%] md:h-[150px] h-[220px] bg-[#3336397c] border text-white text-[13px] md:text-[15px] lg:text-[20px] px-[10px] md:px-[30px] lg:ml-[100px] ml-[20px] '>
                <p className='w-[95%] h-[90%] flex items-center justify-center'>Upgrade your wardrobe with this stylish slim-fit 
                    cotton shirt, available now on OneCart. Crafted from breathable, 
                    high-quality fabric, it offers all-day comfort and effortless style.
                     Easy to maintain and perfect for any setting, this shirt is a must-have 
                     essential for those who value both fashion and function.
                    </p>
            </div>
            <RelatedProduct category={productData.category} subCategory={productData.subCategory} currentProductId={productData._id}/>
        </div>
    </div>
  ) : <div className='opacity-0'></div>
};

export default ProductDetail;*/}


import React, { useContext, useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { shopDataContext } from "../context/ShopContext";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";
import RelatedProduct from "../component/RelatedProduct";

const ProductDetail = () => {
  let { productId } = useParams();
  let { products, currency, addtoCart } = useContext(shopDataContext);

  let [productData, setProductData] = useState(null);

  const [image, setImage] = useState("");
  const [size, setSize] = useState(""); // ✅ FIXED SIZE STATE

  const fetchProductData = () => {
    products.map((item) => {
      if (item._id === productId) {
        setProductData(item);
        setImage(item.image1);
      }
      return null;
    });
  };

  useEffect(() => {
    fetchProductData();
    setSize(""); // reset size when changing product
  }, [productId, products]);

  return productData ? (
    <div>
      
      <div
        className="w-full min-h-screen bg-gradient-to-l from-[#141414] to-[#0c2025]
                  flex flex-col lg:flex-row items-start justify-center gap-6 px-4 sm:px-8 pt-24 pb-12"
      >
       
        <div className="flex flex-col lg:flex-row items-center justify-center gap-4 w-full lg:w-[50%]">
        
          <div className="flex lg:flex-col flex-row lg:w-[20%] gap-3 flex-wrap justify-center">
            {[productData.image1, productData.image2, productData.image3, productData.image4].map(
              (img, i) => (
                <div
                  key={i}
                  className="w-[60px] h-[60px] sm:w-[90px] sm:h-[100px]
                               bg-slate-300 border border-gray-500 rounded-md cursor-pointer"
                >
                  <img
                    src={img}
                    className="w-full h-full rounded-md object-cover"
                    onClick={() => setImage(img)}
                  />
                </div>
              )
            )}
          </div>

          <div
            className="w-[90%] sm:w-[70%] lg:w-[60%] h-[260px] sm:h-[400px] lg:h-[500px]
                       border border-gray-600 rounded-md overflow-hidden"
          >
            <img src={image} className="w-full h-full object-cover rounded-md" />
          </div>
        </div>

        
        <div className="w-full lg:w-[50%] flex flex-col gap-4 text-white">
          <h1 className="text-3xl sm:text-4xl font-semibold">
            {productData.name.toUpperCase()}
          </h1>

          <div className="flex items-center gap-1">
            <FaStar className="text-yellow-400 text-xl" />
            <FaStar className="text-yellow-400 text-xl" />
            <FaStar className="text-yellow-400 text-xl" />
            <FaStar className="text-yellow-400 text-xl" />
            <FaStarHalfAlt className="text-yellow-400 text-xl" />
            <p className="text-lg font-semibold">(124)</p>
          </div>

          <p className="text-3xl font-semibold">
            {currency} {productData.price}
          </p>

          <p className="text-[15px] sm:text-[17px] w-[90%] sm:w-[70%]">
            {productData.description} — stylish, breathable cotton shirt with a modern slim fit.
          </p>

     
          <div className="flex flex-col gap-3 mt-3">
            <p className="text-2xl font-semibold">Select Size</p>

            <div className="flex gap-2">
              {productData.sizes.map((item, index) => (
                <button
                  key={index}
                  className={`border px-4 py-2 rounded-md bg-slate-300 text-black 
                             ${item === size ? "bg-black text-blue-400" : ""}`}
                  onClick={() => setSize(item)} // ✅ FIXED
                >
                  {item}
                </button>
              ))}
            </div>

            <button
              className="text-lg active:bg-slate-600 bg-[#495b61c9] py-4 
                         rounded-xl mt-2 border border-gray-600 w-[200px] text-center shadow-md"
              onClick={() => addtoCart(productData._id, size)} // ✅ FIXED
            >
              Add to Cart
            </button>
          </div>

          <hr className="w-full border-gray-600" />

          <div className="text-sm sm:text-base">
            <p>✔ 100% Original Product</p>
            <p>✔ Cash on delivery available</p>
            <p>✔ Easy return within 7 days</p>
          </div>
        </div>
      </div>

      
      <div
        className="w-full min-h-[60vh] bg-gradient-to-l from-[#141414] to-[#0c2025]
                    flex flex-col items-start pt-12 pb-20"
      >
        <div className="flex px-4 sm:px-8 gap-2">
          <p className="border px-5 py-3 text-white text-sm">Description</p>
          <p className="border px-5 py-3 text-white text-sm">Reviews (124)</p>
        </div>

        <div
          className="w-[90%] sm:w-[80%] bg-[#3336397c] border text-white 
                      text-sm sm:text-base lg:text-lg px-4 sm:px-8 py-6 ml-4 sm:ml-12 mt-6
                     [@media(max-width:400px)]:px-[20px]
                     [@media(max-width:400px)]:py-[20px]
                     [@media(max-width:400px)]:w-[95%]"
        >
          <p className="leading-relaxed">
            Upgrade your wardrobe with this stylish slim-fit cotton shirt...
          </p>
        </div>

        <RelatedProduct
          category={productData.category}
          subCategory={productData.subCategory}
          currentProductId={productData._id}
        />
      </div>
    </div>
  ) : (
    <div className="opacity-0"></div>
  );
};

export default ProductDetail;
