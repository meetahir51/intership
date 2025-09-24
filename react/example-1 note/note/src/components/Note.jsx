import React from 'react'
import '../App.css'
import { RiEditBoxFill } from "react-icons/ri";
import { MdDeleteForever } from "react-icons/md";



function Note({ title, des, color,deleteHandler,mode,edithandler}) {
  return (
    <>
    
    <div className={`${mode==='light'?'for-dark':'for'}`}>

      <div className='boxes'  style={{backgroundColor:color,textAlign:'center'}}>

        {title}

        <p>
          {des}

        </p>
        <div className='dd'>
        <button onClick={deleteHandler}><MdDeleteForever className='editicon' />{/*Delete*/}</button>
        <button className='edit-for' onClick={edithandler}><RiEditBoxFill className='editicon' />
{/* edit*/}</button> </div>
      </div>
      </div>
        

    </>
  )
}

export default Note