import { useState } from 'react';
import './App.css'
import Popup from './Popup';

function App() {

    const [popup, setPopup]=useState(false);
    const [editPopup, setEditPopup]=useState(false);

  return (
    <>
   <div className='flex gap-5'>
       <button className='text-white bg-[black]' onClick={()=>{
      setPopup(true);
     }}>Delete</button>

    <Popup 
    popup={popup} 
    setPopup={setPopup}
    title={'Delete'}
    description={'Are you sure you want to delete this?'}
    />
     

     <button className='text-white bg-[black]' onClick={()=>{
      setEditPopup(true);
     }}>Edit</button>

          <Popup popup={editPopup} setPopup={setEditPopup}
          title={'Edit'}
          description={'Are you sure you want to edit this?'}/>
   </div>
     


    </>
  )
}

export default App
