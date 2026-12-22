// import React from 'react'
// import { Link } from 'react-router-dom'

// export default function Navabar() {
//   return (
//     <div className='d-flex gap-5 m-3'>
//       <Link className='text-decoration-none text-dark border border-dark p-2 '>Home</Link>
//       <Link className='text-decoration-none text-dark border border-dark p-2 '>Login</Link>
//       <Link className='text-decoration-none text-dark border border-dark p-2 '>Register</Link>
//       <Link to="/patients" className='text-decoration-none text-dark border border-dark p-2 '>Patients</Link>
//       <Link to="/add-doctor" className='text-decoration-none text-dark border border-dark p-2 '>add doctor</Link>
//     </div>
//   )
// }


import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navabar() {

  const [isOpen, setIsOpen] = useState(false)

  const closeNavbar = () => {
    setIsOpen(false)
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-primary-subtle m-3">
      <div className="container-fluid">

        <Link className="navbar-brand" to="/" onClick={closeNavbar}>
          My Website
        </Link>

        {/* Toggler button */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation links */}
        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>

          <div className="navbar-nav ms-auto gap-lg-3">

            <Link
              to="/"
              className="nav-link text-dark"
              onClick={closeNavbar}
            >
              Home
            </Link>

            <Link
              to="/login"
              className="nav-link text-dark"
              onClick={closeNavbar}
            >
              Login
            </Link>

            <Link
              to="/register"
              className="nav-link text-dark"
              onClick={closeNavbar}
            >
              Register
            </Link>

            <Link
              to="/patients"
              className="nav-link text-dark"
              onClick={closeNavbar}
            >
              Patients
            </Link>

            <Link
              to="/add-doctor"
              className="nav-link text-dark"
              onClick={closeNavbar}
            >
              Add Doctor
            </Link>

          </div>
        </div>

      </div>
    </nav>
  )
}

