import axios from "axios"
import {useState} from "react"
function Reg()
{
    const[data,setdata]=useState(
        {
            username:"",
            email:"",
            password:""
        }
    )
    const changeName=(e)=>
    {
        setdata({...data,[e.target.name]:e.target.value})

    }
    const submit= async()=>
    {
        try
        {
            //const res=await axios.post("http://localhost:8080/reg",data)
            const res=await axios.post("https://cabsystemsms-1.onrender.com/register",data)
            alert(res.data)

        }
        catch(xyz)
        {
            alert(xyz.response.data)
        }
    }
    return(
        <>
        <h1>Iam App</h1>
        <input onChange={changeName} name="username" placeholder="create username"/><br/>
        <input onChange={changeName} name="email" placeholder="create email"/><br/>
        <input onChange={changeName} name="password" placeholder="create password"/><br/>
        <button onClick={submit}>register</button>
        </>
    )
}
export default Reg
