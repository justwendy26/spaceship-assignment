import React from 'react'
import Data from './Data'
import { useState } from 'react'

function MissionCard() {
const [Status, setStatus] = useState("Active")
const MissionData = [
    {id:1, name:"Orion Iv", destination:'Moon', crew: 20, IsActive: true},
    {id:2, name:"Alioth x", destination:'Mars', crew: 10, IsActive: false},
    {id:3, name:"Nova II", destination:'Pluto', crew: 8, IsActive: true},
    {id:4, name:"Starry Squad", destination:'Sun', crew: 5, IsActive: false},
    {id:5, name:"Cosmic Crew", destination:'Venus', crew: 30, IsActive: true}
  ]
   

 
  return (
    <header className='head'>
      <div className='container'>
       <ul className='list'> 
        {MissionData.map((Mission, index) =>(
        <li key={Mission.id}  className='li'>
          <p className='Mission-name'>{Mission.name}</p>
          <p className='Mission-destination'>{Mission.destination}</p>
          <h3 className='Mission-crew'>{Mission.crew}</h3>
          <h4 >{Mission.IsActive}</h4>
        </li>
        
        ))}
      </ul>
               <h1 className='status'>Check your current status: {Status}</h1>
            <button onClick={() => setStatus("StandBy")}>Change Status</button>
            </div>
        </header>
  )
}

export default MissionCard