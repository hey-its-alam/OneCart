import React, { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";
import { authDataContext } from "./authContext.jsx";

export const userDataContext = createContext();

function UserContext({ children }) {
  const [userData, setUserData] = useState(null);
  const { serverUrl } = useContext(authDataContext);

  const getCurrentUser = async () => {
    try {
      const result = await axios.get(
        serverUrl + "/api/user/getcurrentuser",
        { withCredentials: true }
      );

      setUserData(result.data.user);
    } 
    
    catch (err) {
      // 🔥 Do NOT log error — it shows console error again
      if (err?.response?.status === 401) {
        // user is not logged in
        setUserData(null);
        return; // stop here → no console error
      }

      // log only REAL errors
      console.error("Unexpected error in getCurrentUser:", err);
      setUserData(null);
    }
  };

  useEffect(() => {
    getCurrentUser();
  }, []);

  return (
    <userDataContext.Provider value={{ userData, setUserData, getCurrentUser }}>
      {children}
    </userDataContext.Provider>
  );
}

export default UserContext;
