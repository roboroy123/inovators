import React, { useCallback, useContext, useState } from 'react'
import { AuthContextAPI } from '../../context/AuthContext'
import { NavLink } from 'react-router-dom'
import { UserContextAPI } from '../../context/UserContext'

const UserAccount = () => {
  let {authuser} = useContext(AuthContextAPI)
 let{userProfile} =  useContext(UserContextAPI)
  return (
    <section className="h-[100%] w-[100%] flex items-center justify-center bg-slate-900">
      <article className="min-h-[350px] w-full max-w-md bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-white/20 flex flex-col items-center text-white">
        <header className="h-[140px] w-full bg-gray-900/70 rounded-xl flex flex-col items-center shadow-lg py-4 ">
          <img
            src={authuser?.photoURL}
            alt=""
            className="h-32 w-32 rounded-full border-4 border-blue-500 shadow-lg -mt-18 transition-transform transform hover:scale-105"
          />
          <h2>{authuser?.displayName}</h2>
          <p>{authuser?.email}</p>
        </header>
        {userProfile ? (
          <div className="mt-2">
            <h2 className="text-xl text-violet-400">Personal Info</h2>
            <article className="flex flex-wrap gap-4 mt-2">
              <div className="w-[45%] py-2 px-4 rounded-lg bg-slate-900">
                <h3 className="text-violet-700 font-semibold">Phone Number</h3>
                <p>{userProfile?.phoneNumber}</p>
              </div>
              <div className="w-[45%] py-2 px-4 rounded-lg bg-slate-900">
                <h3 className="text-violet-700 font-semibold">Date of Birth</h3>
                <p>{userProfile?.dateOfBirth}</p>
              </div>
              <div className="w-[45%] py-2 px-4 rounded-lg bg-slate-900">
                <h3 className="text-violet-700 font-semibold">Languages</h3>
                <p>{userProfile?.languages}</p>
              </div>
              <div className="w-[45%] py-2 px-4 rounded-lg bg-slate-900">
                <h3 className="text-violet-700 font-semibold">Gender</h3>
                <p>{userProfile?.gender}</p>
              </div>
              <div className="w-[96%] py-2 px-4 rounded-lg bg-slate-900">
                <h3 className="text-violet-700 font-semibold">Address</h3>
                <p>{userProfile?.address}</p>
              </div>
            </article>
          </div>
        ) : (
          <>
            <div className="h-[180px] w-full flex flex-col items-center justify-center gap-4 text-center">
              <h2 className="text-lg font-semibold text-gray-300">
                User Data not present
              </h2>
              <NavLink
                to="/user-profile/update-profile"
                className="py-3 px-6 rounded-lg cursor-pointer transition-all bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-medium shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95"
              >
                Add user Data
              </NavLink>
            </div>
          </>
        )}
      </article>
    </section>
  );
}

export default UserAccount