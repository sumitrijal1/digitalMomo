import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { fetchorder } from '../../store/checkoutslice'
import { apiauthen } from '../../http'
import QRCode from "react-qr-code"

const Orderdetail = () => {
    const {id} =useParams()
    const dispatch= useDispatch()
    const navigate =useNavigate()
    const {orders} = useSelector((state)=>state.checkout)
   const[filteredorder]= orders?.filter((order)=>order._id===id)
   useEffect(()=>{
           dispatch(fetchorder())
       },[])

  const adminorderpageurl = `http://localhost:3001/admin/orders/${id}`
  

    const cancelorder=async()=>{
     try {
       const response =await apiauthen.patch('/cancel',{id})
       if(response.status==200){
         navigate('/myorders')
       }
     } catch (error) {
      console.log(error.message)
     }
    }
    
    const deleteorder=async()=>{
     try {
       const response =await apiauthen.delete(`/orders/${id}`)
       if(response.status==200){
         navigate('/myorders')
       }
     } catch (error) {
      console.log(error.message)
     }
    }

  return (
 
<div className="py-20 2xl:container 2xl:mx-auto px-6 2xl:px-20">

 

  <div className="flex justify-start item-start space-y-5 flex-col">
    <h1 className="text-1xl  dark:text-black lg:text-2xl font-semibold leading-7 lg:leading-9 text-gray-600">Order {id}</h1>
    <p className="text-base dark:text-gray-300 font-medium leading-6 text-gray-600">21st Mart 2021 at 10:34 PM</p>
  </div>
  <div className="mt-10 flex flex-col xl:flex-row jusitfy-center items-stretch w-full xl:space-x-8 space-y-4 md:space-y-6 xl:space-y-0">
    <div className="flex flex-col justify-start items-start w-full space-y-4 md:space-y-6 xl:space-y-8">
      <div className="flex flex-col justify-start items-start dark:bg-gray-800 bg-gray-50 px-4 py-4 md:py-6 md:p-6 xl:p-8 w-full">
        <p className="text-lg md:text-xl dark:text-white font-semibold leading-6 xl:leading-5 text-gray-800">My Order</p>
         {
            filteredorder?.items.map((order)=>{
                return(
                    <div key={order._id} className="mt-4 md:mt-6 flex flex-col md:flex-row justify-start items-start md:items-center md:space-x-6 xl:space-x-8 w-full">
          <div className="pb-4 md:pb-8 w-full md:w-40">
            <img className="w-full hidden md:block" src={order.product.productimage} alt="dress" />
            <img className="w-full md:hidden" src="https://i.ibb.co/L039qbN/Rectangle-10.png" alt="dress" />
          </div>
          <div className="border-b border-gray-200 md:flex-row flex-col flex justify-between items-start w-full pb-8 space-y-4 md:space-y-0">
            <div className="w-full flex flex-col justify-start items-start space-y-8">
              <h3 className="text-xl dark:text-white xl:text-2xl font-semibold leading-6 text-gray-800">{order.product.productname}</h3>
              
            </div>
            <div className="flex justify-between space-x-8 items-start w-full">
              <p className="text-base dark:text-white xl:text-lg leading-6">Rs.{order.product.productprice} </p>
              <p className="text-base dark:text-white xl:text-lg leading-6 text-gray-800">Qty:{order.quantity}</p>
              <p className="text-base dark:text-white xl:text-lg font-semibold leading-6 text-gray-800">Rs.{order.product.productprice*order.quantity}</p>
            </div>
          </div>
        </div>
                )
            })
        }
      
      </div>
      <div className="flex justify-center flex-col md:flex-row items-stretch w-full space-y-4 md:space-y-0 md:space-x-6 xl:space-x-8">
        <div className="flex flex-col px-4 py-6 md:p-6 xl:p-8 w-full bg-gray-50 dark:bg-gray-800 space-y-6">
          <h3 className="text-xl dark:text-white font-semibold leading-5 text-gray-800">Summary</h3>
          <div className="flex justify-center items-center w-full space-y-4 flex-col border-gray-200 border-b pb-4">
            
           
            <div className="flex justify-between items-center w-full">
              <p className="text-base dark:text-white leading-4 text-gray-800">Payment Method </p>
              <p className="text-base dark:text-gray-300 leading-4 text-gray-600">{filteredorder?.paymentdetail.method}</p>
            </div>
            <div className="flex justify-between items-center w-full">
              <p className="text-base dark:text-white leading-4 text-gray-800">Payment Status </p>
              <p className="text-base dark:text-gray-300 leading-4 text-gray-600">{filteredorder?.paymentdetail.status}</p>
            </div>
            <div className="flex justify-between items-center w-full">
              <p className="text-base dark:text-white leading-4 text-gray-800">Order Status </p>
              <p className="text-base dark:text-gray-300 leading-4 text-gray-600">{filteredorder?.orderstatus}</p>
            </div>
          </div>
          <div className="flex justify-between items-center w-full">
            <p className="text-base dark:text-white font-semibold leading-4 text-gray-800">Total</p>
            <p className="text-base dark:text-gray-300 font-semibold leading-4 text-gray-600">{filteredorder?.totalamount}</p>
          </div>
        </div>
        <div className="flex flex-col justify-center px-4 py-6 md:p-6 xl:p-8 w-full bg-gray-50 dark:bg-gray-800 space-y-6">
          <h3 className="text-xl dark:text-white font-semibold leading-5 text-gray-800">Shipping</h3>
          <div className="flex justify-between items-start w-full">
            <div className="flex justify-center items-center space-x-4">
              <div className="w-8 h-8">
                <img className="w-full h-full" alt="logo" src="https://i.ibb.co/L8KSdNQ/image-3.png" />
              </div>
              <div className="flex flex-col justify-start items-center">
                <p className="text-lg leading-6 dark:text-white font-semibold text-gray-800"> Delivery Charge<br /><span className="font-normal">Delivery with 24 Hours</span></p>
              </div>
            </div>
            <p className="text-lg font-semibold leading-6 dark:text-white text-gray-800">Rs 100</p>
          </div>
         
        </div>
      </div>
    </div>
   <div>
     <div className="bg-gray-50 dark:bg-gray-800 w-full xl:w-96 flex justify-between items-center md:items-start px-4 py-2 md:p-1 xl:p-8 flex-col" style={{height:'300px'}}>
      <h3 className="text-xl dark:text-white font-semibold leading-5 text-gray-800">Customer</h3>
      <div className="flex flex-col md:flex-row xl:flex-col justify-start items-stretch h-full w-full md:space-x-6 lg:space-x-8 xl:space-x-0">
        
        <div className="flex justify-between xl:h-full items-stretch w-full flex-col mt-6 md:mt-0">
          <div className="flex justify-center md:justify-start xl:flex-col flex-col md:space-x-6 lg:space-x-8 xl:space-x-0 space-y-4 xl:space-y-12 md:space-y-0 md:flex-row items-center md:items-start">
            <div className="flex justify-center md:justify-start items-center md:items-start flex-col space-y-4 xl:mt-8">
              <p className="text-base dark:text-white font-semibold leading-4 text-center md:text-left text-gray-800">Address : {filteredorder?.shippingaddress}</p>
              <p className="w-48 lg:w-full dark:text-gray-300 xl:w-48 text-center md:text-left text-sm leading-5 text-gray-600">Phone : {filteredorder?.phonenumber}</p>
            </div>
          
          </div>
          <div className="flex w-full justify-center items-center md:justify-start md:items-start">
           
          {
            filteredorder?.orderstatus!=='cancelled'&&(
              <>
               <button className="mt-6 md:mt-0 dark:border-white dark:hover:bg-gray-900 dark:bg-transparent dark:text-white py-3 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800 border border-gray-800 font-medium w-96 2xl:w-full text-base leading-4 text-gray-800" style={{marginTop:'10px'}}>Edit Order</button>
                <button className="mt-6 md:mt-0 dark:border-white dark:hover:bg-gray-900 dark:bg-transparent dark:text-white py-3 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800 border border-red-800 font-medium w-96 2xl:w-full text-base leading-4 text-gray-800" style={{marginTop:'10px'}} onClick={cancelorder}>Cancel Order</button>
              </>
              
        
              )
            }
          </div>
           {
              filteredorder?.orderstatus!=='cancelled'&&(
          <div className="flex w-full justify-center items-center md:justify-start md:items-start">
           
                 <button className="mt-6 md:mt-0 dark:border-white dark:hover:bg-gray-900 dark:bg-transparent dark:text-white py-3 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800 border border-gray-800 font-medium w-96 2xl:w-full text-base leading-4 text-gray-800" style={{marginTop:'10px',backgroundColor:'red',color:'white'}} onClick={deleteorder} >Delete Order</button>
          </div>
              )}
        </div>
      </div>
    </div> 
    
    <div className="bg-gray-50 dark:bg-gray-800 w-full xl:w-96 flex justify-between items-center md:items-start px-4 py-2 md:p-1 xl:p-8 flex-col" style={{height:'300px',marginTop:'10px'}}>
         <QRCode value={adminorderpageurl}/>
    </div>
   </div>
  </div>
</div>
  )
}

export default Orderdetail
