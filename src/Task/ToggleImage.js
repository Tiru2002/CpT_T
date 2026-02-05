import React, { useState } from 'react'
import samosa from '../shared/images/samosa.jfif';

const ToggleImage = () => {

    const[isToggleImage,setToggle]=useState(false)
  return (
    <div>
        <h1>Task : Toggle Image</h1>
        <div style={{backgroundColor:"black",width:"400px",height:"400px"}}>
          { isToggleImage && (<img src={samosa} alt='samosa' style={{width:"100%",height:"100%"}}/>)}
        </div>
        <h2>{isToggleImage&& "Samosa"}</h2>
        <button type='button' onClick={()=>setToggle(!isToggleImage)}>Toggle Image</button>
      
    </div>
  )
}

export default ToggleImage
