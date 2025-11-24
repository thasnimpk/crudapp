import React, { useState } from 'react'
import img1 from "../../src/assets/30fa38de1bf4074f56c103066afe8bef.jpg";
import axios from 'axios';
import { Await, Navigate, useNavigate } from 'react-router-dom';
function Userdashboard() {



const[uemail,setuemail]=useState("")
const[upassword,setupassword]=useState("")

const Navigate=useNavigate()

const handleuseradd=async()=>{
 const response= await axios.post("http://localhost:5000/Admin/userlogin",{
        uemail,upassword
      });
      if (response.data.success==true) {


        Navigate("/Userdash")
      } else{
        alert(" please enter correctly")
      }

} 


  return (
    <>
   
       <div className="h-screen w-full bg-slate-200  ">
    
      <div className="h-[60px] w-full bg-slate-600 flex items-center justify-between px-6 ">
      
        <div className="flex items-center gap-8">
          <h1 className="text-3xl font-bold text-white">Liora</h1>
          <ul className="flex items-center gap-25">
            <li className="text-white hover:text-gray-200 cursor-pointer">Women</li>
            <li className="text-white hover:text-gray-200 cursor-pointer">Men</li>
            <li className="text-white hover:text-gray-200 cursor-pointer">Child</li>
          </ul>
        </div>

     
        <div className="flex items-center">
          <input type="search"
            placeholder="Search..."
            className="px-4 py-1 rounded border border-gray-300  " />
        </div>
      </div>
   <div className='flex'>


        <div className="h-screen w-[50%] bg-gray-200 flex justify-center items-center">
                <div className="h-[70%] w-[70%] bg-amber-50 ">
                  <h1 className="text-6xl text-center m-2 font-bold text-[#003153]">Liora</h1>
                  <h3 className="text-center m-3 text-[#36454F]">Sign in here</h3>
        
                  <div className="h-[100px] w-full ml-7">
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-600 mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      onChange={(e)=>setuemail(e.target.value)}
                      type="email"
                      placeholder="email"
                      className="w-[75%] px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>
        
                  <div className="h-[100px] w-full ml-7">
                    <label
                      htmlFor="password"
                      className="block text-sm font-medium text-gray-600 mb-2"
                    >
                      Password
                    </label>
                    <input
                     onChange={(e)=>setupassword(e.target.value)}
                      type="password"
                      placeholder="Enter your password"
                      className="w-[75%] px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>
        
                  <div className="h-[100px] w-full flex justify-center items-center">
                    <button
                        onClick={handleuseradd}
                      className="h-[45px] w-[15%] bg-blue-950 text-white font-semibold px-4 py-1 mt-8 rounded-2xl"
                    >
                      Login
                    </button>
                  </div>
                </div>
              </div>
        
              <div
                style={{
                  backgroundImage: `url(${img1})`,
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
                className="h-screen w-[50%]"
              ></div>
   </div>

       </div>


    </>
  )
}

export default Userdashboard