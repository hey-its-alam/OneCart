import User from '../model/userModel.js';
import validator from 'validator';
import bcrypt from 'bcryptjs';
import { gentoken, gentoken1 } from '../config/token.js';

export const registration = async(req, res) => {
    try{
        const {name, email, password} = req.body;
        const existUser = await User.findOne({email});
        if(existUser){
            return res.status(400).json({message: "User already exists"});
        }

        if(!validator.isEmail(email)){
            return  res.status(400).json({message: "Invalid email"});
        }
        if(password.length < 8){
            return res.status(400).json({message: "Password must be at least 8 characters"});
        }
        let hashPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ // see here
            name,
            email,
            password: hashPassword
        });

        let token = await gentoken(user._id);;
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });
       return res.status(201).json(user);
    }
    catch(error){
        console.error("registration:", error);
        res.status(500).json({message: `registration error: ${error}`});
    }
}

export const login=async(req,res)=>{
    try{
        let {email,password}=req.body;
        let user=await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"User does not exist"});
        }
        let isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({message:"Invalid credentials"});
        }

          let token = await gentoken(user._id);;
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });
       return res.status(201).json(user);
    }
     catch(error){
        console.error("login:", error);
        res.status(500).json({message: `login error: ${error}`});
    }
}


export const logout=async(req,res)=>{
    try{
        res.clearCookie("token");
        return res.status(200).json({message:"Logout successful"});
    }
    catch(error){
        console.error("logout:", error);
        res.status(500).json({message: `logout error: ${error}`});
    }
}

export const googleLogin=async(req,res)=>{
    try{
        // Implement Google Login Logic Here
        let {name,email}=req.body;
          let user=await User.findOne({email});
        if(!user){
           user=await User.create({
                name,
                email
                
            });
        }
      

          let token = await gentoken(user._id);
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });
       return res.status(200).json(user);

    }
    catch(error){
        console.error("googleLogin:", error);
        res.status(500).json({message: `googleLogin error: ${error}`});
    }
}

export const adminLogin=async(req,res)=>{
    try{

        let {email,password}=req.body;
        if(email===process.env.ADMIN_EMAIL && password===process.env.ADMIN_PASSWORD){
            let token = await gentoken1(email);
            res.cookie("token", token, {
                httpOnly: true,
                secure: false,
                sameSite: 'strict',
                maxAge: 1 * 24 * 60 * 60 * 1000 // 1 days
            });
           return res.status(200).json(token);
        }
        return res.status(400).json({message:"Invalid admin credentials"})

    }
    catch(error){
        console.error("adminLogin:", error);
        res.status(500).json({message: `adminLogin error: ${error}`});
    }

}