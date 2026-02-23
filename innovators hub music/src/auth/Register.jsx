import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { __AUTH } from "../backend/FirebaseConfig";
import { useNavigate } from "react-router-dom";
import Login from "./Login";
import { NavLink } from "react-router-dom";
import Spinner from "../helpers/Spinner";


const Register = () => {
  let [togglePassword, setTooglePassword] = useState(false);
  let [toggleConfirmPassword, setToogleConfirmPassword] = useState(false);
  let navigate = useNavigate();
  let [isLoading,setIsLoading]=useState(false)

  let [data, setData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  let { username, email, password, confirmPassword } = data;
  let handleChange = (e) => {
    let value = e.target.value;
    let key = e.target.name;
    setData({ ...data, [key]: value });
  };
  let handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsLoading(true)
      if (password !== confirmPassword) {
        toast.error("Confirm Password does not match");
        setData({ ...data, confirmPassword: "" });
      } else {
        let obj = await createUserWithEmailAndPassword(__AUTH, email, password);
        let { user } = obj;

        await updateProfile(user, {
          displayName: username,
          photoURL:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOh_yMe8BtjZZ3Bd4OeaQX_BwktdoNTt5F0A&s",
        });
        sendEmailVerification(user);
        toast("Verification Link Sent");
        toast.success("User Registered Successfully");
        navigate("/auth/login");
      }
    } catch (error) {
      toast.error(error.message);
    }finally{
      setIsLoading(false)
    }
  };
  return (
    <section className="h-[calc(100vh-70px)] w-full bg-gradient-to-r from-gray-900 to-gray-800 flex justify-center items-center text-white ">
      <div className="w-[30%] bg-slate-700 rounded-lg shadow-2xl shadow-gray-800 p-6">
        <header className="text-center text-3xl text-white mt-3">
          Register
        </header>
        <main className="p-2">
          <form onSubmit={handleSubmit}>
            <div className="ml-4 mr-4">
              <label htmlFor="" className="block text-white">
                Username
              </label>
              <input
                type="text"
                id="username"
                placeholder="Enter username"
                className="outline-none border border-gray-500 bg-gray-800 text-white w-[100%] my-1 py-2 rounded-lg pl-2 focus:ring-2 focus:ring-purple-500 transition"
                onChange={handleChange}
                name="username"
                value={username}
              />
            </div>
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
            <div className="ml-4 mr-4 relative">
              <label htmlFor="" className="block text-white">
                Password
              </label>
              <input
                type={togglePassword ? "text" : "password"}
                id="password"
                placeholder="Enter your Password"
                className="outline-none border border-gray-500 bg-gray-800 text-white w-[100%] my-1 py-2 rounded-lg pl-2 focus:ring-2 focus:ring-purple-500 transition"
                onChange={handleChange}
                name="password"
                value={password}
              />
              {togglePassword ? (
                <FaEye
                  className="absolute top-10 right-3 cursor-pointer"
                  onClick={() => setTooglePassword(!togglePassword)}
                />
              ) : (
                <FaEyeSlash
                  className="absolute top-10 right-3 cursor-pointer"
                  onClick={() => setTooglePassword(!togglePassword)}
                />
              )}
            </div>
            <div className="ml-4 mr-4 relative">
              <label htmlFor="" className="block text-white">
                Confirm Password
              </label>
              <input
                type={toggleConfirmPassword ? "text" : "password"}
                id="conpass"
                placeholder="Confirm Password"
                className="outline-none border border-gray-500 bg-gray-800 text-white w-[100%] my-1 py-2 rounded-lg pl-2 focus:ring-2 focus:ring-purple-500 transition"
                onChange={handleChange}
                name="confirmPassword"
                value={confirmPassword}
              />
              {toggleConfirmPassword ? (
                <FaEye
                  className="absolute top-10 right-3 cursor-pointer"
                  onClick={() =>
                    setToogleConfirmPassword(!toggleConfirmPassword)
                  }
                />
              ) : (
                <FaEyeSlash
                  className="absolute top-10 right-3 cursor-pointer"
                  onClick={() =>
                    setToogleConfirmPassword(!toggleConfirmPassword)
                  }
                />
              )}
            </div>
            <div className="ml-4 mr-4">
              <button className="outline-none  w-[100%] my-1 py-2 rounded-lg pl-2  p-3 mt-3 mb-3 cursor-pointer bg-blue-800 bg-gradient-to-r from-blue-700 to-blue-900 text-white font-semibold transition hover:scale-105 hover:from-blue-800">
                Register
              </button>
              {/* <button className="outline-none w-[90px] my-1 py-1 rounded-2xl pl-2 bg-blue-500 p-3">
                Reset
              </button> */}
            </div>
            <div className="mt-2 text-center">
              <span>Already Have an Account ?</span>
              <NavLink to="/auth/login" className="text-green-600">
                Login
              </NavLink>
            </div>
          </form>
        </main>
      </div>
      {isLoading && <Spinner />}
    </section>
  );
};

export default Register;