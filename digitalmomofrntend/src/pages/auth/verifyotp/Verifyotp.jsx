import { useEffect, useState } from "react";
import { LiaAddressCard } from "react-icons/lia";
import { useDispatch, useSelector } from "react-redux";
import { forgotpassword, loginuser, verifyotp } from "../../../store/authslice";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";



const Verifyotp = () => {
  const [otp,setOtp]= useState(null)
  const [submitted, setSubmitted] = useState(false)
  const navigate =useNavigate()
  const {status,email} = useSelector((state)=>state.auth)
 const dispatch = useDispatch()
 const datas ={
    email :email,
    otp : otp
 }
 const handlesubmit =(e)=>{
  e.preventDefault()
   setSubmitted(true)

  dispatch(verifyotp(datas))
 }
  useEffect(()=>{
   if (!submitted) return 
   if(status ==="success"){
    navigate("/resetpassword")
   }
  },[status,submitted])
  return (
  <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
           <LiaAddressCard className="mx-auto h-14 w-auto mt-15"/>
          
          <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900">
            Sign in to your account
          </h2>
          
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form action="#" method="POST" className="space-y-6"  autoComplete="off" onSubmit={handlesubmit }>
            <div>
              <label htmlFor="email" className="block text-sm/6 font-medium text-gray-900">
                Verify OTP
              </label>
              <div className="mt-2">
                <input
                  id="Otp"
                  name="Otp"
                  type="Otp"
                  required
                  autoComplete="off"
                  onChange={(e)=>setOtp(e.target.value)}
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>

           
            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Send OTP
              </button>
             
            </div>
          </form>
        </div>
      </div>
  )
}

export default Verifyotp
