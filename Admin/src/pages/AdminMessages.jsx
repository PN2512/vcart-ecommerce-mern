import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthDataContext } from "../context/Authcontext";

const AdminMessages = () => {

  const { serverUrl } = useContext(AuthDataContext);
  const [messages, setMessages] = useState([]);

  const fetchMessages = async () => {
    const res = await axios.get(`${serverUrl}/api/contact/getAllMessages`);
    if (res.data.success) {
      setMessages(res.data.messages);
    }
  };

  const markRead = async (id) => {
    await axios.put(`${serverUrl}/api/contact//markMessageRead/${id}`);
    fetchMessages();
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  return (

    <div style={{ padding: "30px" }}>
      <h2>User Contact Messages</h2>

      {messages.map((msg) => (

        <div
          key={msg._id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "8px"
          }}
        >

          <h4>{msg.name}</h4>
          <p>{msg.email}</p>
          <p><b>{msg.subject}</b></p>
          <p>{msg.message}</p>

          <button onClick={() => markRead(msg._id)}>
            Mark as Read
          </button>

        </div>

      ))}

    </div>

  );
};

export default AdminMessages;