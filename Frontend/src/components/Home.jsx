import React, { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux';
import { useParams, useSearchParams } from 'react-router-dom';
import { addToPastes, updateToPastes } from '../redux/pasteSlice';
import { useSelector } from 'react-redux';
import User from './user/user';

const Home = () => {
 

  const dispatch = useDispatch();

  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");

  const pastes = useSelector((state) => state.paste.pastes);

  const [title, setTitle] = useState('');
  const [value, setValue] = useState('');

  
  useEffect(() => {
    if (pasteId && pastes.length > 0) {
      const pasteToEdit = pastes.find(p => p._id === pasteId);
      if (pasteToEdit) {
        setTitle(pasteToEdit.title);
        setValue(pasteToEdit.content);
      }
    }
    if(!pasteId){
        setTitle('');
        setValue('');
    }
    
  }, [pasteId, pastes]);



  function CreatePaste(){
    if(title.trim()==='' || value.trim()==='')return;

    const newPaste = {
      _id: pasteId || Date.now().toString(36) + Math.random().toString(36).substring(2),
      createdAt: new Date().toISOString(),
      title: title,
      content: value,
    };

    if(pasteId){
      //update
      dispatch(updateToPastes(newPaste));
    }else{
      dispatch(addToPastes(newPaste));
    }

    setTitle('');
    setValue('');
    setSearchParams({});
  }


  return (
    <div>
      <div className='flex gap-5 items-center'>
      <input 
      type="text" 
      placeholder='Enter your title here...'
      value={title}
      onChange={(e)=>setTitle(e.target.value)}
      className='p-2 border rounded-md mt-2'
      />
      <button 
      className='text-black p-2 border rounded-md mt-2'
      onClick={CreatePaste}
      >
        {pasteId?'Update Paste':'Create Paste'}
      </button>
    </div>
    <div>
      <textarea
      value={value}
      placeholder='Enter your Paste here....'
      onChange={(e)=>{setValue(e.target.value)}}
      rows={20}
      className='p-2 border rounded-md mt-2 w-full'
      />
    </div>
    <div>
      <User/>
    </div>
    </div>
  )
}

export default Home
