import React from 'react'
import React, {useState} from 'react'
import Input from './input.jsx'

const Signup = () => {
    const [Formdtail, setFormdtail] = useState({
        username: "",
        email: "",
        password: ""
    })

    const HandleInputChange = (e) => {
    console.log(e.target.value, e.target.name);
    setFormdtail({
        ...Formdtail,
        [e.target.name]: e.target.value
    })
  };
  const HandleClick = () => {
    console.log("Form submitted", Formdtail);   
  }
  return (
    <div>
       <Input HandleInputChange={HandleInputChange} type={"signup"} HandleClick={HandleInputChange}/>
    </div>
  )
}

export default Signup