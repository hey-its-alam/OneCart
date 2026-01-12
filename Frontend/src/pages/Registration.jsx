import React, { useState, useContext } from 'react';
import logo from '../assets/logo.png';
import { useNavigate } from 'react-router-dom';
import google from '../assets/google.png';
import { IoEyeOutline, IoEye } from "react-icons/io5";
import { authDataContext } from '../context/authContext';
import axios from 'axios';
import { auth, provider } from '../utils/Firebase.js';
import { signInWithPopup } from "firebase/auth";
import { userDataContext } from '../context/UserContext.jsx';


function Registration  ()  {
  const [show, setShow] = useState(false);
  const { serverUrl } = useContext(authDataContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  let {userdata,getCurrentUser}=useContext(userDataContext);
  const navigate = useNavigate();

  
  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/registration`,
        { name, email, password },
        { withCredentials: true })
        getCurrentUser();
        navigate("/");
      console.log(result.data);
    } catch (error) {
      console.log("Registration error:", error.response?.data || error.message);
    }
  };

  const googleSignup =async () => {
    // Implement Google Signup Logic Here
    try {
      const response = await signInWithPopup(auth, provider);
      let user=response.user;
      let name=user.displayName;
      let email=user.email;

      const result = await axios.post(
        `${serverUrl}/api/auth/googlelogin`,
        { name, email },
        { withCredentials: true }
      );
      console.log(result.data);
        getCurrentUser();
        navigate("/");
     
    }
    catch (error) {
      console.log("Google Signup error:", error.response?.data || error.message);
    }
  }

  return (
    <div className='w-[100vw] h-[100vh] bg-gradient-to-b from-[#141414] to-[#0c2025] text-white flex flex-col items-center justify-start'>
      
      <div
        className='w-[100%] h-[80px] flex items-center justify-start px-[30px] gap-[10px] cursor-pointer'
        onClick={() => navigate("/")}
      >
        <img className='w-[40px]' src={logo} alt='logo' />
        <h1 className='text-[22px] font-sans'>OneCart</h1>
      </div>

      <div className='w-[100%] h-[100px] flex items-center justify-center flex-col gap-[10px]'>
        <span className='text-[25px] font-semibold'>Registration Page</span>
        <span className='text-[16px]'>Welcome to OneCart, Place your order</span>
      </div>

      <div className="max-w-[600px] w-[90%] h-[500px] bg-[#00000025] border border-[#96969636] backdrop-blur-2xl rounded-lg shadow-lg flex items-center justify-center">
        <form onSubmit={handleSignup} className='w-[90%] h-[90%] flex flex-col items-center justify-start gap-[20px]'>

          {/* ✅ Google Register Button */}
          <div className="w-[90%] h-[50px] bg-[#42656cae] rounded-lg flex items-center justify-center gap-[10px] py-[20px] cursor-pointer hover:bg-[#528a93ae] transition-all duration-300  "onClick={googleSignup}>
            <img src={google} alt='google' className='w-[30px]' /> Registration with Google
          </div>

          <div className='w-[100%] h-[20px] flex items-center justify-center gap-[10px]'>
            <div className='w-[40%] h-[1px] bg-[#96969635]'></div>
            <span className="text-[#ccc] text-sm tracking-wide">OR</span>
            <div className='w-[40%] h-[1px] bg-[#96969635]'></div>
          </div>

          <div className='w-[90%] h-[400px] flex flex-col items-center justify-center gap-[15px] relative'>
            <input
              type="text"
              className='w-[100%] h-[50px] border-[2px] border-[#96969635] backdrop-blur-sm rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7] px-[20px] font-semibold'
              placeholder='UserName'
              required
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
            <input
              type="email"
              className='w-[100%] h-[50px] border-[2px] border-[#96969635] backdrop-blur-sm rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7] px-[20px] font-semibold'
              placeholder='Email'
              required
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />
            <div className='w-[100%] relative'>
              <input
                type={show ? "text" : "password"}
                className='w-[100%] h-[50px] border-[2px] border-[#96969635] backdrop-blur-sm rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7] px-[20px] font-semibold'
                placeholder='Password'
                required
                onChange={(e) => setPassword(e.target.value)}
                value={password}
              />
              {!show ? (
                <IoEyeOutline
                  className='w-[20px] h-[20px] cursor-pointer absolute right-[5%] top-[50%] translate-y-[-50%]'
                  onClick={() => setShow(true)}
                />
              ) : (
                <IoEye
                  className='w-[20px] h-[20px] cursor-pointer absolute right-[5%] top-[50%] translate-y-[-50%]'
                  onClick={() => setShow(false)}
                />
              )}
            </div>

            <button
              type="submit"
              className='w-[100%] h-[50px] bg-[#6060f5] rounded-lg flex items-center justify-center mt-[20px] text-[17px] font-semibold'
            >
              Create Account
            </button>

            <p className='flex gap-[10px]'>
              You have any account?
              <span
                className='text-[#5555f6cf] text-[17px] font-semibold cursor-pointer'
                onClick={() => navigate("/login")}
              >
                Login
              </span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Registration;
