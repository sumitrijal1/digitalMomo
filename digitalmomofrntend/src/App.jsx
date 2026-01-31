import './App.css'
import {  BrowserRouter, Route,Routes ,RouterProvider } from 'react-router-dom'
import Navbar from './globals/components/navbar/Navbar'
import Footer from './globals/components/footer/Footer'

import { Provider } from 'react-redux'
import store from "./store/store"
import { Home } from './pages/home/Home'
import Login from "./pages/auth/login/Login"
import Cart from './pages/cart/Cart'
import Register from './pages/auth/register/register'
import Productdetails from './pages/productdetails/Productdetails'
import Checkout from './pages/checkout/Checkout'

import Khaltisuccess from './pages/success/Khaltisuccess'
import Userprofile from './pages/profile/Userprofile'
import Myorder from './pages/myorder/Myorder'
import Orderdetail from './pages/orderdetails/Orderdetail'
import Myorderqrs from './pages/myorderqrs/Myorderqrs'
import Forgotpassword from './pages/auth/forgotpassword/Forgotpassword'
import Verifyotp from './pages/auth/verifyotp/Verifyotp'
import Resetpassword from './pages/auth/resetpassword/Resetpassword'

import {io} from 'socket.io-client'

export const socket =io("http://localhost:3000",{
  auth:{
    token:localStorage.getItem('token')
  }
})



function App() {
 

  return (
    <>
     <Provider store ={store}>
     {/* <Navbar/>
  <RouterProvider router={router}/>
  <Footer/>   */}
  <BrowserRouter>
  <Navbar/>
  <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/cart" element={<Cart/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/productsdetail/:id" element={<Productdetails/>}/>
    <Route path ="/checkout" element={<Checkout/>}/>
    <Route path="/success" element={<Khaltisuccess/>}/>
    <Route path="/profile" element={<Userprofile/>}/>
    <Route path="/myorders" element={<Myorder/>}/>
     <Route path="/myordersqrs" element={<Myorderqrs/>}/>
    <Route path="/myorder/:id" element={<Orderdetail/>}/>
    <Route path="/forgotpassword" element={<Forgotpassword/>}/>
    <Route path="/verifyotp" element={<Verifyotp/>}/>
    <Route path="/resetpassword" element={<Resetpassword/>}/>
    
    
    
     
    
       
  
  </Routes>
  <Footer/>
  </BrowserRouter>
  

    </Provider>
    
    </>
  )
}

export default App
