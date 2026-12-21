// import React, {useState,useEffect} from 'react'
// import axios from 'axios'

// export default function patients() {
//     // useEffect(()=>{
//     //     alert()
//     // },[])

//     useEffect(()=>{
//         fetchPatients()
//     },[])

//     const[patients,setPatients]=useState([])

//     function fetchPatients(){
//         axios.get("https://doc-back1.onrender.com/patients")
//             .then(res=>{

//                 console.log(res)
//                 setPatients(res.data)
//             })
//     }
//     return (
//         <div>
//             <p>Patients codeee</p>
//         </div>
//     )
// }

import React, { useState, useEffect } from 'react'
import axios from 'axios'
export default function Patients() {
    useEffect(() => {
        fetchPatients()
    }, [])
    const [patients, setPatients] = useState([])
    const [search, setSearch] = useState("")
    function fetchPatients() {
        axios.get("https://doc-back1.onrender.com/patients")
            .then((res) => {
                console.log(res.data)
                setPatients(res.data)
            })
    }
    const filteredPatients=patients.filter((i)=>{
        return i.name.toLowerCase().match(search.toLocaleLowerCase())
    })
    return (
        <div className='container mt-3 '>
            <div className='row my-3'>
                <div className='col-12 col-md-5'>
                    <input type="text"
                        placeholder='Enter patient name'
                        className='form-control'
                        onChange={(e) => setSearch(e.target.value)} />
                </div>
            </div>
            <div className='row row-col-1 row-cols-sm-2 row-cols-md-4 g-3 '>
                {
                    filteredPatients.length == 0 ? (
                        <p>No Data</p>
                    ) : (
                        filteredPatients.map((i) => (
                            <div className='col' key={i.id}>
                                <div className='card p-3'>
                                    <p>Patient Name:{i.name}</p>
                                    <p>Age:{i.age}</p>
                                    <p>Disease:{i.disease}</p>
                                    <p>Doctor Allocated:{i.doctor.name}</p>

                                </div>

                            </div>
                        ))
                    )
                }

            </div>
        </div >
    )
}
