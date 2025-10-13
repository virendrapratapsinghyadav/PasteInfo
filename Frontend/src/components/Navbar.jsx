import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex  justify-between'>
      <div className='flex flex-row gap-4 place-content-evenly'>
        <NavLink to="/">
        Home
      </NavLink>
      <NavLink to="/pastes">
        Pastes
      </NavLink>
      </div>
      <div>
        user
      </div>
    </div>
  )
}

export default Navbar
