import React, { useContext, useState } from "react";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import Spinner from "../helpers/Spinner";
import {
  sendEmailVerification,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { __AUTH } from "../backend/FirebaseConfig";
import toast from "react-hot-toast";
import { AuthContextAPI } from "../context/AuthContext";

const Login = () => {
  let [data, setData] = useState({
    email: "",
    password: "",
  });
  let [isLoading, setIsLoading] = useState(false);
  let [togglePassword, setTooglePassword] = useState(false);
  let { email, password } = data;
  let navigate = useNavigate();
  let {setAuthUser} = useContext(AuthContextAPI);

  let handleChange = (e) => {
    let value = e.target.value;
    let key = e.target.name;
    setData({ ...data, [key]: value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      let obj = await signInWithEmailAndPassword(__AUTH, email, password);
      //console.log(obj)
      let { user } = obj;
      console.log(user);
      if (user.emailVerified === true) {
        toast.success("Login Successfull");
        setAuthUser(user)
        navigate("/");
      } else {
        toast.error("Verify Your Email");
        sendEmailVerification(user);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <section className="h-[calc(100vh-70px)] w-full bg-gradient-to-r from-gray-900 to-gray-800 flex justify-center items-center text-white">
      <div className="w-[30%] bg-slate-700 rounded-lg shadow-2xl shadow-gray-800 p-6">
        <header className="text-center text-3xl text-white mt-4">Login</header>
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

            <div className="ml-4 mr-4">
              <button className="outline-none  w-[100%] my-1 py-2 rounded-lg pl-2  p-3 mt-3 mb-3 cursor-pointer bg-blue-800      bg-gradient-to-r from-blue-700 to-blue-900 text-white font-semibold transition hover:scale-105 hover:from-blue-800">
                Login
              </button>
              {/* <button className="outline-none w-[90px] my-1 py-1 rounded-2xl pl-2 bg-blue-500 p-3">
                Reset
              </button> */}
            </div>
            <div className="mt-2 text-center mb-3">
              <span>Don't Have an Account ?</span>
              <NavLink to="/auth/register" className="text-green-600">
                Register
              </NavLink>
            </div>
            <div className="mt-1 text-center">
              <NavLink to="/auth/forget-password" className="text-green-600">
                Forget Password ?
              </NavLink>
            </div>
          </form>
        </main>
      </div>
      {isLoading && <Spinner />}
    </section>
  );
};

export default Login;