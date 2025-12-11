import React, { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const Login = () => {


    const navigate = useNavigate()

    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")
    const [error, seterror] = useState("")

    const handleSubmit = (e)=>{
        e.preventDefault()
        
        if(email.trim === ""){
            alert("please enter email first")
            return;
        }

        axios.post("http://localhost:3000/users/login",{ email , password})
        .then((res)=>{
            console.log(res.data.token);
            localStorage.setItem("token",res.data.token)
            setemail("");
            setpassword("");
            navigate("/");
        })
        .catch((err) => {
          console.log(err);
          if(err.response && err.response.data && err.response.data.message){
              seterror(err.response.data.message);
          } else {
              seterror("Network Error: Could not connect to server");
          }
      });
      
    };

  return (
    <div className='h-screen w-full bg-gray-200 flex justify-center items-center '>
      <form onSubmit={(e)=>{
        handleSubmit(e)
      }}  className=' w-[450px] border bg-white rounded-2xl py-3 px-7'>
        <h1 className='text-center text-2xl'>Login Here</h1>
        <label htmlFor="email" >Email :</label>
        <input type="text" className='border outline-none w-full mt-3  rounded py-1 px-2' id='email'
        value={email}
        onChange={(e)=>{
           console.log(e.target.value);
            setemail(e.target.value)
        }}
        />
        <br />
        <br />
        <label htmlFor="password">Password :</label>
        <input type="password" className='border outline-none w-full mt-3 rounded py-1 px-2' id='password'
        value={password}
        onChange={(e)=>{
            setpassword(e.target.value)
        }}
        />
        <br />
        <br />

        {error && <p className='text-red-500'>{error}</p>}
        
       <div className='flex justify-center'>
         <button  className='rounded bg-blue-400 text-white px-2.5 py-1'>Login</button>
       </div>
       <br />
       <p className='text-center'>if you don't have an account? <Link to="/register">Register</Link></p>
      </form>
    </div>
  )
}

export default Login
