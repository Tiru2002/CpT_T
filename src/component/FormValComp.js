import React, { useState } from 'react'

const FormValComp = () => {
    const [user,setUser] = useState({
        fname:"",
        lname:"",
        password:""
    });

const inputChange=(event)=>{
    // console.log(event.target.type);
    // console.log(event.target.name);
    // console.log(event.target.value);
    const {type,name,value} = event.target;
    setUser({...user,[name]:value});
}

const checkData = (event)=>{
   event.preventDefault();
   if(user.fname===""){
     window.alert("first name is Required");
     return false;
   }
   if(!user.fname.match("[a-zA-Z]{2,15}")){
      window.alert("first name contain only character min-2 and max-15");
     return false;
   }
   window.alert(JSON.stringify(user));
}
    return (
        <div>
            <h2>Form Validation</h2>
            <form onSubmit={checkData}>
                <input type='text' name='fname' onChange={inputChange} placeholder='enter first name' value={user.fname} /><br/>
                
                <button type='submit'>Submit</button>
            
            </form>
        </div>
    )
}

export default FormValComp
