import React from "react";

const Input = ({ HandleInputChange, type}) => {
  
  return (
    <div>
        <h1>{type= "signup" ? "Sign Up" :"Login"}</h1>
        {type == "signup" &&        <input name="username" type="text" onChange={HandleInputChange} placeholder="username"/>
}
      <input name="email" type="text" onChange={HandleInputChange} placeholder="email"/>
      <input name="password" type="text" onChange={HandleInputChange} placeholder="password"/>
      <button onClick={HandleClick}>{type =="signup" ? "signup" : "login"}</button>
    </div>
  );
};

export default Input;
