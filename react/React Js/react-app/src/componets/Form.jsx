import React from 'react'

function Form() {
    const handleClick=()=>{
        console.log('button cliked');
        
    }
    const handleNameChange=(e)=>{console.log(e.target.value);
    }
    const handleSubmit=(e)=>{e.preventDefault();
        console.log('data submited ');
        
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="">Name</label>
        <input type="text" onChange={handleNameChange}/>
        <button onClick={handleClick}>Submit</button>
      </form>
    </div>
  )
}

export default Form
