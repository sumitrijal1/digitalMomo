import React from 'react'
import {useParams} from "react-router-dom"
import Review from './components/review/Review'
import Product from './components/product/Product'

const Productdetails = () => {
  const{id}= useParams()
  return (
    <div>
      <Product id ={id}/>
      <Review/>
    </div>
  )
}

export default Productdetails
