import React, { useState } from 'react'
import samosa from '../shared/images/samosa.jfif';
import dosa from '../shared/images/dosa.jfif';                           
const ChangeMultipleImages = () => {
    const[displayImg,setImg]=useState("")
    const[isSamosa,setSamosa]=useState(false)
    const[isDosa,setDosa]=useState(false)

  return (
    <div>
      <div style={{backgroundColor:"black",width:"400px",height:"400px"}}>

        (displayImg && (<img src={displayImg} style={{width:"400px",height:"400px"}}/>))
      </div>
      <button type='button'  onClick={()=>setImg(samosa)}>Samosa</button>
      <button type='button'  onClick={()=>setImg(dosa)}>Samosa</button>
    </div>
  )
}

export default ChangeMultipleImages
