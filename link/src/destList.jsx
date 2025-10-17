import React, { useState } from 'react'
import Ooty from './assets/ooty.webp'
import Kodai from './assets/kodaikaanal.webp'
import Yercard from './assets/yercard.webp'
import './Destlist.css'
import Nav from './Nav'



export default function DestList() {
  const [chan,setChan]=useState("")
 
 
    const destinations = [
{ id: 1, img:Ooty,name: "Goa", type: "Beach", country: "India" },
{ id: 2, img:Kodai,name: "Manali", type: "Mountain", country: "India" },
{ id: 3, img:Yercard,name: "Paris", type: "City", country: "France" },
{ id: 4, img:Ooty,name: "Bali", type: "Beach", country: "Indonesia" }
];
    const filtered=destinations.filter((destination)=>destination.name.toLowerCase().includes(chan.toLowerCase()) )
    const destinationslist=filtered.map((destination)=>(
  
    <div className='card' key={destination.id}>
      <img src={destination.img} alt="" />
      <h1>{destination.name}</h1>
      <p>{destination.type}</p>
      <p>{destination.country}</p>
      
    </div>
   
    ))

   


  return (
    <>
    
    <input type="text" value={chan} onChange={(event)=>setChan(event.target.value)} style={{height: '20px', width: '200px',borderRadius: '20px' }}/>
    
      <div className='con'>
    {
    filtered.length>0?(
    destinationslist):(
      <h1><center>No Result!!!</center></h1>
    )

}
    

     </div>
      

  </>
      )

}
