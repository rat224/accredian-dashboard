import React,
{useRef,useEffect}
from "react";

import Peer from "peerjs";

export default function VideoCall(){

const myVideo=useRef();

useEffect(()=>{

const peer =
new Peer();

navigator.mediaDevices
.getUserMedia({
video:true,
audio:true
})
.then(stream=>{

myVideo.current.srcObject=stream;

});

},[]);

return(

<div>

<h2>Video Call</h2>

<video
ref={myVideo}
autoPlay
/>

</div>

);

}