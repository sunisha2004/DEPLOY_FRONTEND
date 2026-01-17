import axios from 'axios'
import React from 'react'
import { useState } from 'react'

function Login() {

    const [formdata,setFormdata] = useState({
        email:'',
        pass:''
    })


    const handlechange = (e)=>{
        setFormdata({
            ...formdata,
            [e.target.name]:e.target.value
        })

    }

    const handlesubmit = async (e)=>{
        e.preventDefault()
        try {

            const res = await axios.post(`${import.meta.env.VITE_API_URL}login`,formdata)
            console.log(res);

            if(res.status==200){
                localStorage.setItem("token",res.data.token)
                alert("logined successfull")
            }
            else{
                alert("login error")
            }
            
            
        } catch (error) {

            alert("login error")
            
        }

    }

    
  return (
    <div>
        <form onSubmit={handlesubmit}>
            <h1>Login page</h1>
            <input type="email" name='email' value={formdata.email} onChange={handlechange} />
            <input type="password" name='pass' value={formdata.pass} onChange={handlechange} />
            <button type='submit'>Login</button>
        </form>
    </div>
  )
}

export default Login