import { configureStore } from "@reduxjs/toolkit";
import cartreducer from "./cartslice"
import productReducer from "./productslice"
import authReducer from "./authslice"
import  checkoutreducer  from "./checkoutslice";

const store = configureStore({
    reducer:{
        cart:cartreducer,
        product:productReducer,
        auth:authReducer,
        checkout:checkoutreducer
    }
})


export default store 