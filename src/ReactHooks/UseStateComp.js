import React, { useState } from 'react'

const UseStateComp = () => {
  const [count,setCount] =useState(0);
  const [name,setName] = useState("Panchashil");
  const [course,setCourse] = useState(["ReactJS","Angular","Python","Java","MySql"]);

  const updatecount=()=>{
    setCount(count+1);
  }

    return (
        <div>
            <h2>This is UseStateComp</h2>
            <p>Count:<strong>{count}</strong></p>
            <button type='button' onClick={()=>updatecount()}>count++</button>{" "}
            <button type='button' onClick={()=>setCount(count+1)}>count++</button><hr/>
             <p>Name:<strong>{name}</strong></p>
             <button type='button' onClick={()=>setName("Panchashil Wankhede")}>change name</button><hr/>
            <ul>
                {
                    course.map((value,index)=>{
                        return <li key={index}>{value}</li>
                    })
                }
            </ul>
        </div>
    )
}

export default UseStateComp
