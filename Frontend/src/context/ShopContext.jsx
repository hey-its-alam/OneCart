import React, { Children, createContext, useContext, useEffect, useState } from 'react'
import { authDataContext } from './authContext';
import axios from 'axios';
import Card from '../component/Card';
import { userDataContext } from './UserContext';
import { getUserCart } from '../../../Backend/controller/cartController';
import { toast } from 'react-toastify';
export const shopDataContext=createContext();



function ShopContext  ({children})  {

    let [products,setProducts]=useState([]);
    let [search,setSearch]=useState('')
    let {userData}=useContext(userDataContext);
    let [showSearch,setShowSearch]=useState(false)
    let {serverUrl}=useContext(authDataContext);
    let [cartItem,setCartItem]=useState({});

    let currency='₹';
    let delivery_fee=40;

    const getProdcuts=async()=>{
        try{
            let result=await axios.get(serverUrl+"/api/product/list")
           
            setProducts(result.data);
        }
        catch(error){
            console.log(error);
        }
    }

    const addtoCart=async(itemId,size)=>{
            if(!size){
                console.log("Select Product Size");
                toast.error("Please select a size!"); 
                return;
            }
            let cartData=structuredClone(cartItem)
            if(cartData[itemId]){
                if(cartData[itemId][size]){
                    cartData[itemId][size] +=1;
                }
                else{
                    cartData[itemId][size]=1;
                }
            }
            else{
                cartData[itemId]={};
                cartData[itemId][size]=1;
            }

                 toast.success("Item added to cart!");
            setCartItem(cartData);
            if(userData){
                try{
                 let result=   await axios.post(serverUrl+'/api/cart/add',{itemId,size},{withCredentials:true})
                        console.log(result.data)
                   
                }
                catch(error){
                    console.log(error)
                  
                }
            }


           

           
    }

     const getUserCart=async()=>{
                try{
                const result=await axios.post(serverUrl+'/api/cart/get',{},{withCredentials:true})
                setCartItem(result.data)
                }
                catch(error){
                    console.log(error)

                }
            }

            const updateQuantity=async(itemId,size,quantity)=>{
                let cartData=structuredClone(cartItem)
                cartData[itemId][size]=quantity
                setCartItem(cartData);
                if(userData){
                try{
                    await axios.post(serverUrl+'/api/cart/update',{itemId,size,quantity},{withCredentials:true});
                }
                catch(error){
                    console.log(error)
                }
            }
        }

    const getCartCount=()=>{
        let totalCount=0;
        for(const items in cartItem){
            for(const item in cartItem[items]){
                try{
                    if(cartItem[items][item]>0){
                        totalCount+=cartItem[items][item]
                    }
                }
                catch(error){

                }
            }
        }
        return totalCount
    }

    const getCartAmount=()=>{
        let totalAmount=0;
        for(const items in cartItem){
            let itemInfo=products.find((product)=>product._id===items);
            for(const item in cartItem[items]){
                     try{
                        if(cartItem[items][item]>0){
                            totalAmount+=itemInfo.price*cartItem[items][item];
                        }
                     }
                 catch(error){

                         }
            }
        }
        return totalAmount;
       
    }

    useEffect(()=>{
        getProdcuts();
    },[])

    useEffect(()=>{
        getUserCart();
    },[])


    let value={
            products,currency,delivery_fee,getProdcuts,search,setSearch,showSearch,setShowSearch,cartItem,addtoCart,getCartCount,setCartItem,updateQuantity,getCartAmount
    }
  return (
    
        <shopDataContext.Provider value={value}>
            {children}
        </shopDataContext.Provider>
        
        
  )
}

export default ShopContext