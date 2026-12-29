import React, { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "./authContext";

export const UserDataContext = createContext();

const UserDataProvider = ({ children }) => {

  const [userdata, setUserdata] = useState(null);

  const { serverUrl } = useContext(AuthContext);

  const getcurrentUser = async () => {

    // Prevent API call if serverUrl not ready
    if (!serverUrl) return;

    try {

      const result = await axios.get(
        `${serverUrl}/api/user/getcurrentUser`,
        { withCredentials: true }
      );

      setUserdata(result.data);
      console.log(result.data);

    } catch (error) {

      // user not logged in
      setUserdata(null);

      console.log("User not logged in");

    }

  };

  useEffect(() => {
    getcurrentUser();
  }, [serverUrl]); // run only when serverUrl ready

  const value = {
    userdata,
    setUserdata,
    getcurrentUser,
  };

  return (
    <UserDataContext.Provider value={value}>
      {children}
    </UserDataContext.Provider>
  );
};

export default UserDataProvider;