import React, { useContext, useEffect, useState, createContext } from 'react'
import { AuthDataContext } from './Authcontext';
import axios from 'axios';

export const adminDataContext = createContext();

const Admincontext = ({ children }) => {
  const [admindata, setadmindata] = useState(null);
  const { serverUrl } = useContext(AuthDataContext);

  // ===== Existing admin fetch =====
  let getadmin = async () => {
    try {
      let result = await axios.get(`${serverUrl}/api/user/getadmin`, {
        withCredentials: true
      });
      setadmindata(result.data);
      console.log(result.data);
    } catch (error) {
      setadmindata(null);
      console.log(error);
    }
  };

  useEffect(() => {
    getadmin();
  }, []);

  // ===== NEW: Contact messages =====
  const [contactMessages, setContactMessages] = useState([]);

  const fetchContactMessages = async () => {
    try {
      const res = await axios.get(`${serverUrl}/api/contact/messages`, {
        withCredentials: true
      });
      if (res.data.success) {
        setContactMessages(res.data.messages);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Optional: call fetch when admin is loaded
  useEffect(() => {
    if (admindata) {
      fetchContactMessages();
    }
  }, [admindata]);

  // ===== Provide everything in context =====
  let value = {
    admindata,
    setadmindata,
    getadmin,
    contactMessages,
    fetchContactMessages,
  };

  return (
    <adminDataContext.Provider value={value}>
      {children}
    </adminDataContext.Provider>
  );
};

export default Admincontext;