import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'

import { fetchproducts } from '../../../store/productslice'
import { useNavigate } from 'react-router-dom'

const Product = () => {
  const navigate= useNavigate()
    
    const dispatch = useDispatch()
    const {data:product,status}= useSelector((state)=>state.product)


   
    useEffect(()=>{
      dispatch(fetchproducts())
    },[])

    if(status=="loading"){
      return <h1>loading......</h1>
    }
    
 

  return (
    

<div className="w-screen h-screen flex justify-center items-center">
 
   {
    product.map((products)=>{
      return (
         <div key={products._id} onClick={()=>navigate(`/productsdetail/${products._id}`)} className="container mx-auto max-w-sm w-full p-4 sm:w-1/2">
         <div   className="card flex flex-col justify-center p-10 bg-white rounded-lg shadow-2xl">
      <div className="prod-title">
        <p className="text-2xl uppercase text-gray-900 font-bold">{products.productname}</p>
        <p className="uppercase text-sm text-gray-400">
          {products.productdescription}
        </p>
      </div>
      <div className="prod-img">
        <img src={products.productimage}
             className="w-full object-cover object-center" />
      </div>
      <div className="prod-info grid gap-10">
        <div>
        
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-900">
          <p className="font-bold text-xl">Rs.{products.productprice}</p>

        </div>
      </div>
    </div>
      </div>
      )
    })
   }

</div>
    
  )
}

export default Product
