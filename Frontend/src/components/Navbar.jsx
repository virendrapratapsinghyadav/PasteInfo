import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaUserAstronaut } from "react-icons/fa";
import User from "./User";


const Navbar = () => {

  const[showUser, setShowUser] = useState(false);

  const toggleUser = () => {
    setShowUser(prev => !prev);
  };

  return (
    <div className="relative">
      <div className="flex  justify-between  m-2 px-2 py-1 items-center">
      <div className="flex flex-row gap-4 text-2xl font-bold mt-2">
        <NavLink className='text-blue-400 p-1 px-2 rounded-xl bg-white' to="/">Home</NavLink>
        <NavLink className='text-blue-400 p-1 px-2 rounded-xl bg-white' to="/pastes">Pastes</NavLink>
      </div>
      <div 
      onClick={toggleUser}
      className=" text-3xl px-2 pt-1 border cursor-pointer">
      <FaUserAstronaut />
      </div>
    </div>
    {
      showUser && (
        <div>
          <User/>
        </div>
      )
    }
    </div>
  );
};

export default Navbar;
