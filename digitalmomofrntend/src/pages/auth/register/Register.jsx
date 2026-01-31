import { useState } from "react";
import { LiaAddressCard } from "react-icons/lia";
import { useDispatch, useSelector } from "react-redux";
import { registeruser } from "../../../store/authslice";
import { useNavigate } from "react-router-dom";

import { useEffect } from "react";


const Register = () => {
  const [submitted, setSubmitted] = useState(false)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const {status}= useSelector((state)=>state.auth)
  const [userdata ,setUserdata]= useState({
    username:"",
    phonenumber:"",
    email:"",
    password:""
  })
  const handlechange=(e)=>{
    const {name,value} = e.target
    setUserdata({
      ...userdata,
      [name]:value
    })
  }
  const handlesubmit =(e)=>{
    e.preventDefault()
    setSubmitted(true)
    dispatch(registeruser(userdata))
    
  }
  useEffect(()=>{
    if (!submitted) return  
  if(status==="success"){
     navigate("/login")
  }
  if(status === "error"){
    alert("something went wrong, please try again later ")
    setSubmitted(false)
  }
  },[status,submitted,navigate])
  return (
  <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
           <LiaAddressCard className="mx-auto h-14 w-auto mt-15"/>
          <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900">
            Sign in to your account
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form action="#" method="POST" className="space-y-6" onSubmit={handlesubmit} autoComplete="off">
            <div>
              <label htmlFor="username" className="block text-sm/6 font-medium text-gray-900">
             UserName
              </label>
              <div className="mt-2">
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                 autoComplete="off"
                  onChange={handlechange}
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm/6 font-medium text-gray-900">
                Email address
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                autoComplete="off"
                  onChange={handlechange}
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <label htmlFor="phonenumber" className="block text-sm/6 font-medium text-gray-900">
               Phone Number
              </label>
              <div className="mt-2">
                <input
                  id="phonenumber"
                  name="phonenumber"
                  type="text"
                  required
                 autoComplete="off"
                 onChange={handlechange}
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm/6 font-medium text-gray-900">
                  Password
                </label>
                
              </div>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  autoComplete="off"
                  onChange={handlechange}
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Sign in
              </button>
            </div>
          </form>

         
        </div>
      </div>
  )
}

export default Register
