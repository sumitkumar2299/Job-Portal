// import React from 'react'
// import { NavLink } from 'react-router-dom'

// function Navbar() {
//     const navlinks = [
//         {
//             name:"Home",
//             link: '/'
//         },
//         {
//             name:"jobs",
//             link:"/jobs"

//         }
//     ]
//   return (

//      <>
//      <section className='fixed w-full bg-gray-800 text-white'>
//         <div className='h-16 lg:px-10 flex justify-between items-center'>
//             <div>
//                 <NavLink className= ' text-3xl font-bold text-orange-600' to="/">BeuJobs</NavLink>
//             </div>
//             <div>
//                 <ul className='flex gap-5 justify-between items-center '>
//                     {navlinks?.map((data,index) => 
//                     <li key={index}>
//                         <NavLink to={data?.link}>{data?.name}</NavLink>
//                         </li>
//                     )}
//                      <li>
//                         <NavLink to='/login'>Login</NavLink>
//                         </li>
//                 </ul>
//             </div>
//         </div>
//      </section>
//      </>
   
//   )
// }

// export default Navbar





























import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navlinks = [
    {
      name: 'Home',
      link: '/'
    },
    {
      name: 'Jobs',
      link: '/jobs'
    }
  ]

  return (
    <nav className="fixed w-full bg-gray-800 text-white shadow-md z-50">
      <div className="h-16 lg:px-10 px-4 flex justify-between items-center">
        {/* Logo */}
        <div>
          <NavLink className="text-3xl font-bold text-orange-600" to="/">
            BeuJobs
          </NavLink>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:block">
          <ul className="flex gap-6 justify-between items-center">
            {navlinks.map((data, index) => (
              <li key={index}>
                <NavLink
                  to={data.link}
                  className="hover:text-orange-400 transition"
                >
                  {data.name}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to="/login" className="hover:text-orange-400 transition">
                Login
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="focus:outline-none"
          >
            {/* Hamburger Icon */}
            {menuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-gray-800 px-4 pb-4">
          <ul className="flex flex-col gap-4">
            {navlinks.map((data, index) => (
              <li key={index}>
                <NavLink
                  to={data.link}
                  className="block hover:text-orange-400 transition"
                  onClick={() => setMenuOpen(false)}
                >
                  {data.name}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink
                to="/login"
                className="block hover:text-orange-400 transition"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}

export default Navbar





