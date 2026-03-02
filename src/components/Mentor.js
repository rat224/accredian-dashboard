import React,
{useEffect,useState}
from "react";

import {
collection,
getDocs
}
from "firebase/firestore";

import { db } from "../firebase";

export default function Mentor(){

const [mentors,setMentors]=useState([]);

useEffect(()=>{

const load=async()=>{

const snap=
await getDocs(
collection(db,"mentors")
);

setMentors(
snap.docs.map(doc=>doc.data())
);

};

load();

},[]);

return(

<div>

<h2>Mentors</h2>

{mentors.map((m,i)=>(

<div key={i}>
{m.name}
</div>

))}

</div>

);

}