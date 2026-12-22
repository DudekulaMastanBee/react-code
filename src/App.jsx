import React from 'react'
import Navabar from './Navabar'
import DoctorCard from './DoctorCard'
import AddDoctor from './AddDoctor'
import Patients from './Patients'
export default function App() {
  
  return (
    <div>
      <Navabar/>
      {/* <AddDoctor/> */}
      {/* doctors logic */}
      <Patients/>
      {/* <DoctorCard name="ram" age="35" gender="male"  specialization="heart" />
      <DoctorCard name="sam" age="25" gender="male"  specialization="brain"/>
      <DoctorCard name="kim" age="45" gender="male"  specialization="stomach"/> */}
      
    </div>
  )
}
