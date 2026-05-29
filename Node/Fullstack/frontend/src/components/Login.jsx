import React , {useState} from 'react'
import Input from './input'
const Login = () => {
  return (
    <div>
        <Input HandleInputChange={Hab} type={"login"} />
    </div>
  )
}

export default Login