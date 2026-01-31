import React from 'react'
import { NavLink } from 'react-router-dom'

const Userprofile = () => {
  return (

        <div className="flex flex-col justify-center items-center h-screen">
            <div className="relative flex flex-col items-center rounded-[20px] w-175 max-w-[95%] mx-auto bg-white bg-clip-border shadow-3xl shadow-shadow-500 dark:bg-navy-800! dark:text-white dark:shadow-none! p-3">
                <div className="mt-2 mb-8 w-full">
                    <h4 className="px-2 text-xl font-bold text-navy-700 dark:text-black">
                  History
                    </h4>
                    <p className="mt-2 px-2 text-base text-gray-600">
                    Here is the OverView of what you have done so far....
                    </p>
                </div> 
                <div className="grid grid-cols-2 gap-4 px-2 w-full">
                    <div className="flex flex-col items-start justify-center rounded-2xl bg-white bg-clip-border px-3 py-4 shadow-3xl shadow-shadow-500 dark:bg-navy-700! dark:shadow-none"
                    style={{border:"1px solid navy",display:'flex',alignItems:'center',justifyContent:'center'}}>
                    
                    <NavLink  to ="/myorders"className="text-base font-medium text-blue-700 dark:text-blue">
                        My Orders
                    </NavLink>
                    </div>
                <div className="flex flex-col items-start justify-center rounded-2xl bg-white bg-clip-border px-3 py-4 shadow-3xl shadow-shadow-500 dark:bg-navy-700! dark:shadow-none"
                    style={{border:"1px solid navy",display:'flex',alignItems:'center',justifyContent:'center'}}>
                    
                    <NavLink  to ="/myordersqrs"className="text-base font-medium text-blue-700 dark:text-blue">
                        My Orders Qrs
                    </NavLink>
                    </div>
                <div className="flex flex-col items-start justify-center rounded-2xl bg-white bg-clip-border px-3 py-4 shadow-3xl shadow-shadow-500 dark:bg-navy-700! dark:shadow-none"
                    style={{border:"1px solid navy",display:'flex',alignItems:'center',justifyContent:'center'}}>
                    
                    <NavLink  to ="/myorders"className="text-base font-medium text-blue-700 dark:text-blue">
                        My Orders
                    </NavLink>
                    </div>
                   
                   
                </div>
            </div>  
            <p className="font-normal text-navy-700 mt-20 mx-auto w-max">Profile Card component from <a href="https://horizon-ui.com?ref=tailwindcomponents.com" target="_blank" className="text-brand-500 font-bold">Horizon UI Tailwind React</a></p>  
        </div>
   





 

  
  )
}

export default Userprofile
