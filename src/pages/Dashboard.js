import React,{useState} from "react";

import Chat from "../components/Chat";
import Mentor from "../components/Mentor";
import VideoCall from "../components/VideoCall";

export default function Dashboard(){

const [page,setPage]=useState("chat");

return(

<div>

<button onClick={()=>setPage("chat")}>
Chat
</button>

<button onClick={()=>setPage("mentor")}>
Mentor
</button>

<button onClick={()=>setPage("video")}>
Video
</button>

{page==="chat"&&<Chat/>}
{page==="mentor"&&<Mentor/>}
{page==="video"&&<VideoCall/>}

</div>

);

}