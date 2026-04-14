import React from 'react'
import { useToast } from '../ContextApi/Toastprovider'

function Testing() {
    const { addToast } = useToast();

    const handleClick = (e)=>{
    //   addToast({ type: "success", message: "Success ✅" });
// addToast({ type: "error", message: "Error " });
// addToast({ type: "info", message: "Info ℹ️" });
addToast({ type: "loading", message: "Loading..." ,duration:3000 });
    }
  return (
    <div className='w-full'>
        <button
         className='btn btn-accent flex justify-center item center my-10 '
        onClick={handleClick}
        >Click me</button>
    </div>
  )
}

export default Testing