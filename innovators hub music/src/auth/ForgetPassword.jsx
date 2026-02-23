import { sendPasswordResetEmail } from 'firebase/auth';
import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom';
// import Spinner from '../helpers/Spinner';

import toast from 'react-hot-toast';
import { __AUTH } from '../backend/FirebaseConfig';

const ForgetPassword = () => {
    let [email,setEmail] = useState("")
     let [isLoading, setIsLoading] = useState(false);
     let navigate = useNavigate()


   const  handleChange=(e)=>{
    setEmail(e.target.value)
   }

    const handleSubmit= async(e)=>{
        e.preventDefault()
        try {
            // setIsLoading(true)
            await sendPasswordResetEmail(__AUTH,email)
            toast.success("Reset link sent to mail")
            navigate("/auth/login")
        } catch (error) {
            toast.success(error.message)
            
        }finally{
            // setIsLoading(false)
        }
    }
    
  return (
    <section className="h-[calc(100vh-70px)] w-full bg-gradient-to-r from-gray-900 to-gray-800 flex justify-center items-center text-white">
      <div className="w-[30%] bg-slate-700 rounded-lg shadow-2xl shadow-gray-800 p-6">
        <header className="text-center text-3xl text-white mt-4">
          Reset Password
        </header>
        <main className="p-2">
          <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
            <div className="ml-4 mr-4">
              <label htmlFor="" className="block text-white">
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="Enter your Email"
                className="outline-none border border-gray-500 bg-gray-800 text-white w-[100%] my-1 py-2 rounded-lg pl-2 focus:ring-2 focus:ring-purple-500 transition"
                onChange={handleChange}
                name="email"
                value={email}
              />
            </div>

            <div className="ml-4 mr-4">
              <button className="outline-none  w-[100%] my-1 py-2 rounded-lg pl-2  p-3 mt-3 mb-3 cursor-pointer bg-blue-800      bg-gradient-to-r from-blue-700 to-blue-900 text-white font-semibold transition hover:scale-105 hover:from-blue-800">
                Reset Password
              </button>
              {/* <button className="outline-none w-[90px] my-1 py-1 rounded-2xl pl-2 bg-blue-500 p-3">
                    Reset
                  </button> */}
            </div>
            <div className="ml-4 mr-4">
              <NavLink to="/auth/login">
                <button className="outline-none  w-[100%] my-1 py-2 rounded-lg pl-2  p-3 mt-3 mb-3 cursor-pointer bg-red-800      bg-gradient-to-r from-red-700 to-red-900 text-white font-semibold transition hover:scale-105  hover:from-red-800">
                  Cancel
                </button>
              </NavLink>
            </div>
          </form>
        </main>
      </div>
      {isLoading && <Spinner />}
    </section>
  );
}

export default ForgetPassword