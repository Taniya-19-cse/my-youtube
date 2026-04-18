import React, { useEffect, useState } from 'react'
import ChatMessage from './ChatMessage'
import { useDispatch, useSelector } from 'react-redux';
import { addMessage } from '../utils/chatSlice';
import { generateRandomName,makeText } from '../utils/Helper';
export const LiveChat = () => {
  const [LiveMessage,setLiveMessage]=useState("");
  const dispatch=useDispatch();
  const chatMessage=useSelector((store)=>store.chat.messages);
  useEffect(()=>{
    const i=setInterval(()=>{
      // API polling
      dispatch(
        addMessage({
          name:generateRandomName(),
          messages:makeText(10),
        })
      )
      
    },2000)
    return()=> clearInterval(i)
  },[]);
  return (
    <>
    <div className='w-full h-[500px] ml-2 p-2 border border-black bg-slate-100 rounded-lg overflow-y-scroll flex flex-col-reverse'
    >
      {
        chatMessage.map((c,idx)=>(
        <ChatMessage key={idx} name={c.name} message={c.messages} />))
      }
    </div>
    <form className='w-full ml-2 p-2 border border-black  ' onSubmit={(e)=>{  e.preventDefault();
      dispatch(addMessage({
        name:'Taniya',
        messages :LiveMessage,
      }))
    }}>
    
      <input type="text" name="" id=""  className='w-94 px-2' value={LiveMessage} onChange={(e)=> setLiveMessage(e.target.value)} />
      <button className='px-2 mx-4 bg-green-100'>Send</button>
    </form>
    </>
  )
}
