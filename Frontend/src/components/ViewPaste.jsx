import React from 'react'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom'

const ViewPaste = () => {
   
  const {id} = useParams();
  const pastes = useSelector(state=>state.paste.pastes);

  const paste = pastes.find(p=>p._id===id)

  if(!paste){
    return <p>Paste not found</p>
  }

  return (
    <div className="p-4 border rounded shadow-md">
      <h1 className="text-xl font-bold mb-2">{paste.title}</h1>
      <p className="whitespace-pre-wrap text-gray-700">{paste.content}</p>
      <p className="text-sm text-gray-500 mt-4">
        Created on: {new Date(paste.createdAt).toLocaleDateString()}
      </p>
    </div>
  )
}

export default ViewPaste
