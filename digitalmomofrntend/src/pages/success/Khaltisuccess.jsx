import React, { useEffect, useState } from 'react'
import { apiauthen } from '../../http'
import Loader from '../../globals/loader/Loader'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { emptycart } from '../../store/cartslice'

const Khaltisuccess = () => {
  const queryparams = new URLSearchParams(location.search)
  const pidx = queryparams.get("pidx")
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [loading,setLoading] = useState(true)
  const verifypidx = async()=>{
    try {
      const response =  await apiauthen.post("/verify",{pidx})
      if(response.status ===200){
        setLoading(false)
        
      }

    } catch (error) {
      
    }
  }
  useEffect(()=>{
    verifypidx()
      
      dispatch(emptycart())
      navigate("/")

  },[])
  if(loading){
    return (<Loader status="Verifying"/>)
    
  }
   else{
    return(
      <Loader status='Verified'/>
    )
    
  }

 
}

export default Khaltisuccess
