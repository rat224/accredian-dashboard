import React, { useState } from "react";
import Chat from "./components/Chat";
import Community from "./components/Community";
import Placement from "./components/Placement";

function Dashboard({ user }) {

  const [active, setActive] = useState("community");

  return (

    <div className="dashboard">

      <div className="sidebar">

        <h3>Welcome</h3>
        <p>{user}</p>

        <button onClick={() => setActive("community")}>
          Community
        </button>

        <button onClick={() => setActive("chat")}>
          Chat
        </button>

        <button onClick={() => setActive("placement")}>
          Placement
        </button>

      </div>

      <div className="main">

        {active === "community" && <Community user={user} />}

        {active === "chat" && <Chat user={user} />}

        {active === "placement" && <Placement user={user} />}

      </div>

    </div>

  );

}

export default Dashboard;