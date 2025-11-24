 import React from 'react'
 import {BrowserRouter,Routes,Route} from "react-router-dom"
import Admin from '../components/Admin'
import Login from '../components/Login'
import Userdashboard from '../components/Userdashboard'
import Userdash from '../components/Userdash'


 
 function Layoutroutes() {
   return (
     <>
    
    <BrowserRouter>
    <Routes>
         <Route path="/" element={<Login/>}/>
    <Route path="/admin" element={<Admin/>}/>
    <Route path="/user" element={<Userdashboard/>}/>
     <Route path="/" element={<Userdash/>}/>
       <Route path="/Userdash" element={<Userdash />} />
    </Routes>
    
    </BrowserRouter>
     
     
     </>
   )
 }
 
 export default Layoutroutes