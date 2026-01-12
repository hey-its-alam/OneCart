import  uploadOnCloudinary  from "../config/cloudinary.js";
import Product from "../model/productModel.js";

export const addProduct=async(req,res)=>{
    try{
            let {name,description,price,category,subcategory,sizes,date,bestseller}=req.body;
            let image1=await uploadOnCloudinary(req.files.image1[0].path);
            let image2=await uploadOnCloudinary(req.files.image2[0].path);
            let image3=await uploadOnCloudinary(req.files.image3[0].path);
            let image4=await uploadOnCloudinary(req.files.image4[0].path);

            let productData={
                name,
                description,
                price:Number(price),
                category,
                subcategory,
                sizes:JSON.parse(sizes),
                date:Date.now(),
                bestseller:bestseller==="true"?true:false,
                image1,
                image2,
                image3,
                image4
            }

            const product = await Product.create(productData);
            return res.status(201).json(product);
    }
    catch(error){
        console.error("Error adding product:", error);
        res.status(500).json({ message: `AddProduct error ${error}` });
    }
}

export const listProduct=async(req,res)=>{
    try{
        const products = await Product.find({});
        return  res.status(200).json(products);
    }
    catch(error){
        console.error(" ListProducts error:", error);
        res.status(500).json({ message: `ListProduct error ${error}` });
    }
}

export const removeProduct=async(req,res)=>{
    try{

        let {id}=req.params;
        const product = await Product.findByIdAndDelete(id);
        return  res.status(200).json({message:"Product removed successfully"});
    }
    catch(error){
        console.error(" RemoveProduct error:", error);
        res.status(500).json({ message: `RemoveProduct error ${error}` });
    }
}