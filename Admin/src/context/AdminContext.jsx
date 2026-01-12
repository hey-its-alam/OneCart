import React, { useEffect } from 'react'
import { createContext } from 'react';
import { useState } from 'react';
import { useContext } from 'react';
import { authDataContext } from './AuthContext.jsx';
import axios from 'axios';

export const adminDataContext =createContext();

const AdminContext = ({children}) => {
    let [adminData,setAdminData]=useState(null);
    let {serverUrl}=useContext(authDataContext);

    const getAdmin = async () => {
  try {
    const result = await axios.get(serverUrl+"/api/user/getadmin", {
      withCredentials: true,
    });

    setAdminData(result.data);
    console.log("admin data from context:", result.data);

  } catch (error) {
    setAdminData(null);
    console.error("Error fetching admin data:", error);
  }
};

    
      useEffect(()=>{
        getAdmin();
      },[])

    

    let value={
        adminData,
        setAdminData,
        getAdmin
    }
  return (
    <div>
        <adminDataContext.Provider value={value}>
            {children}
        </adminDataContext.Provider>
    </div>
  )
}

export default AdminContext