import React, { useContext, useState } from "react";
import { AuthContextAPI } from "../../context/AuthContext";
import { doc ,setDoc } from "firebase/firestore";
import { __DB } from "../../backend/FirebaseConfig";
import toast from "react-hot-toast";
import { UserContextAPI } from "../../context/UserContext";
import DeleteAccount from "./DeleteAccount";
// import { useState } from "react";


const UpdateProfile = () => {
  let {authuser}=useContext(AuthContextAPI)
  let {userProfile}=useContext(UserContextAPI)
  let [data,setData] = useState({
    phoneNo:userProfile?.phoneNumber,
    dob: userProfile?.dateofBirth,
    languages: userProfile?.languages,
    gender: userProfile?.gender,
    address: userProfile?.address,
  });
  let {phoneNo,dob,languages,gender,address} = data

  let handleChange = (e) =>{
      let key = e.target.name
      let value = e.target.value
      setData({...data,[key]:value})
  }

  let handleSubmit=async(e)=>{
    e.preventDefault();
    let {displayName,email,photoURL,uid}=authuser
    let payload={
      name:displayName,
      email:email,
      photo:photoURL,
      id:uid,
      phoneNumber:phoneNo,
      dateOfBirth:dob,
      gender:gender,
      languages:languages,
      address:address,
      role:"user",

    };
    console.log(payload);
  try{
    let user_collection= doc(__DB, "user_profile", uid)
    await setDoc(user_collection,payload)
    // doc(__DB,"user_profile",uid)
   toast.success("Details Added")
  }catch(error){
    toast.error(error.message)

  }
    

   
  };
  return (
    <section className="h-[100%] w-[100%] flex items-center justify-center">
      <article className="min-h-[400px] w-[600px] bg-gray-800 rounded-xl p-4">
        <h2 className="text-center text-2xl">Upload Profile Data</h2>
        <form className="mt-8 flex flex-col gap-4" onSubmit={handleSubmit}>
          <article className="flex gap-5 ">
            <div className="flex gap-2 flex-col w-[48%]">
              <label htmlFor="phoneNo" className="block text-[18px]">
                Phone Number
              </label>
              <input
                type="tel"
                id="phoneNo"
                placeholder="Enter phone number"
                className="outline-none bg-amber-50 py-2 px-4 rounded-lg text-black focus:ring-4 focus:ring-blue-500 transition"
                onChange={handleChange}
                name="phoneNo"
                value={phoneNo}
              />
            </div>
            <div className="flex gap-2 flex-col w-[48%]">
              <label htmlFor="dob" className="block text-[18px]">
                Date of Birth
              </label>
              <input
                type="date"
                id="dob"
                placeholder="Enter phone number"
                className="outline-none bg-amber-50 py-2 px-4 rounded-lg text-black focus:ring-4 focus:ring-blue-500 transition"
                onChange={handleChange}
                name="dob"
                value={dob}
              />
            </div>
          </article>
          <article className="flex gap-5 ">
            <div className="flex gap-2 flex-col w-[48%]">
              <label htmlFor="languages" className="block text-[18px]">
                Languages
              </label>
              <input
                type="text"
                id="languages"
                placeholder="Language"
                className="outline-none bg-amber-50 py-2 px-4 rounded-lg text-black focus:ring-4 focus:ring-blue-500 transition"
                onChange={handleChange}
                name="languages"
                value={languages}
              />
            </div>
            <div className="flex gap-2 flex-col w-[48%]">
              <label htmlFor="" className="block text-[18px]">
                Gender
              </label>
              <div className="flex gap-2 font-semibold text-lg">
                <input
                  type="radio"
                  name="gender"
                  onChange={handleChange}
                  value="Male"
                  checked={gender==="Male"}
                />
                Male
                <input
                  type="radio"
                  name="gender"
                  onChange={handleChange}
                  value="Female"
                  checked={gender==="Female"}
                />
                Female
                <input
                  type="radio"
                  name="gender"
                  onChange={handleChange}
                  value="Others"
                  checked={gender==="Others"}
                />
                <span></span>
                Others
              </div>
            </div>
          </article>
          <article>
            <div className="flex gap-2 flex-col w-[100%]">
              <label htmlFor="address" className="block text-[18px]">
                Address
              </label>
              <textarea
                id="address"
                placeholder="Address"
                className="outline-none bg-amber-50 py-2 px-4 rounded-lg text-black 
                "
                onChange={handleChange}
                name="address"
                value={address}
              />
            </div>
          </article>
          <article>
            <button className="w-[100%] py-2 px-5 rounded-lg cursor-pointer transition-all bg-blue-500 hover:bg-blue-600 text-lg font-semibold" onSubmit={handleSubmit}>
              Submit
            </button>
          </article>
        </form>
      </article>
    </section>
  );
};

export default UpdateProfile;