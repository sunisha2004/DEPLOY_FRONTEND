import axios from 'axios';
import React, { useState } from 'react'

function AddData() {

    const [formdata,setFormdata] = useState({
        title:'',
        price:'',
        image:''

    })

    

    const convertBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const fileReader = new FileReader();
      fileReader.readAsDataURL(file);
      fileReader.onload = () => {
        resolve(fileReader.result);
      };
      fileReader.onerror = (error) => {
        reject(error);
      };
    });
  };


  const handlechange = async (e)=>{
    if(e.target.name === "image"){
      const file = e.target.files[0];
      const base64 = await convertBase64(file);
      setFormdata({...formdata,[e.target.name]:base64})
    }else{
      setFormdata({...formdata,[e.target.name]:e.target.value})
    }
  }



  const handlesubmit = async(e)=>{
    e.preventDefault()
    try {

        const token = localStorage.getItem('token')
        if(!token){
            alert("Authentication failed")
        }
        const res = await axios.post(`${import.meta.env.VITE_API_URL}adddata`,formdata,{
            headers:{
                Authorization:`Bearer ${token}`
            }

        })

        console.log(res);


        
        
    } catch (error) {

        alert("error adding data")
        
    }

  }


  return (
    <div>
        <form onSubmit={handlesubmit}>
            <input type="text" name='title' value={formdata.title} onChange={handlechange} placeholder='enter title'/>
            <input type="text" name='price' value={formdata.price} onChange={handlechange} placeholder='enter price' />
            <input type="file" name='image' onChange={handlechange} />
            <button type='submit'>Submit</button>

        </form>
    </div>
  )
}

export default AddData