import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Card from './Card';



const Paste = () => {
  
  //Helps in getting all the data
  const pastes = useSelector((state)=>state.paste.pastes); // this paste came from the store who is storing the reducers
   
  //To run actions
  const dispatch = useDispatch();

  //To store the search
  const [searchTerm, setSearchTerm] = useState("");
  
  //Get all the filtered data from the pastes we got above 
  const filteredData = pastes.filter((paste)=>paste.title.toLowerCase().includes(searchTerm.toLowerCase()) || paste.content.toLowerCase().includes(searchTerm.toLowerCase()))

  return (
    <div>
      <div>
        <div>
          <input 
          type="search" 
          placeholder='Search here..'
          value={searchTerm}
          onChange={(e)=>setSearchTerm(e.target.value)}
          className="w-full bg-transparent border border-white rounded-md p-1 mt-5 mb-3"
          />
          <div className='flex flex-col gap-5'>
            {
              filteredData.length>0 && 
              filteredData.map(
                (paste)=>(
                    <Card
                    key={paste._id}
                    id={paste._id}
                    paste={paste}
                    title={paste.title}
                    content={paste.content}
                    createdAt={paste.createdAt}
                    />
                  )
              )
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default Paste
