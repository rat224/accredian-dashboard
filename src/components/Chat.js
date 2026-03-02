import React, { useState, useEffect } from "react";
import { db, auth } from "../firebase";

import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp
} from "firebase/firestore";

function Chat() {

  const rooms = ["General", "Data Science", "Cloud", "Placement"];

  const [room, setRoom] = useState("General");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  // load messages realtime
  useEffect(() => {

    const q = query(
      collection(db, "rooms", room, "messages"),
      orderBy("createdAt")
    );

    const unsubscribe = onSnapshot(q, snapshot => {

      setMessages(
        snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
      );

    });

    return unsubscribe;

  }, [room]);

  // send message
  const sendMessage = async () => {

    if (!message.trim()) return;

    await addDoc(
      collection(db, "rooms", room, "messages"),
      {
        text: message,
        user: auth.currentUser.email,
        createdAt: serverTimestamp()
      }
    );

    setMessage("");

  };

  return (

    <div>

      <h2>Community Chat</h2>

      {/* room selector */}
      <select
        value={room}
        onChange={(e)=>setRoom(e.target.value)}
      >
        {rooms.map(r=>(
          <option key={r}>{r}</option>
        ))}
      </select>

      {/* messages */}
      <div style={{
        height:"300px",
        border:"1px solid gray",
        marginTop:"10px",
        padding:"10px",
        overflowY:"scroll"
      }}>

        {messages.map(msg=>(
          <div key={msg.id}>
            <b>{msg.user}</b>: {msg.text}
          </div>
        ))}

      </div>

      {/* input */}
      <input
        value={message}
        onChange={(e)=>setMessage(e.target.value)}
        placeholder="Type message"
      />

      <button onClick={sendMessage}>
        Send
      </button>

    </div>

  );

}

export default Chat;