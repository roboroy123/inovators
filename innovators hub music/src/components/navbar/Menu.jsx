import React, { useContext } from "react";
import { NavLink ,useNavigate} from "react-router-dom";
import { AuthContextAPI } from "../../context/AuthContext";
import { signOut } from "firebase/auth";
import { __AUTH } from "../../backend/FirebaseConfig";
import toast from "react-hot-toast";
import { UserContextAPI } from "../../context/UserContext";

const Menu = () => {
  let { authuser } = useContext(AuthContextAPI);
  let {userProfile,isLoading}=useContext(UserContextAPI);
  let navigate = useNavigate()

  const logout = async()=>{
    try{
      await signOut(__AUTH)
      toast.success("Logged out")
      navigate("/auth/login")

    }catch (error){
      toast.error(error.message);
    }
  }
  
  
  return (
    <aside>
      <ul className="flex gap-3 font-semibold text-white items-center" >
     {userProfile?.role === "admin" && authuser &&(
       <li>
       <NavLink
         to="/admin"
         className={(obj) => {
           let { isActive } = obj;
           return `py-2 px-4 rounded-lg cursor-pointer hover:bg-blue-800 ${
             isActive && "bg-blue-600"
           } `; //using template string in backticks
         }}
       >
         Admin
       </NavLink>
     </li>
     )}
        <li>
          <NavLink
            to="/"
            className={(obj) => {
              let { isActive } = obj;
              return `py-2 px-4 rounded-lg cursor-pointer hover:bg-blue-800 ${
                isActive && "bg-blue-600"
              } `; //using template string in backticks
            }}
          >
            Home
          </NavLink>
        </li>
        {authuser ? (
          <>
            <li>
              <button className="py-2 px-4 rounded-lg cursor-pointer hover:bg-blue-800"
              onClick={logout}
              >
                Logout
              </button>
            </li>
            <li>
              <NavLink to ="/user-profile">
                <img src={authuser.photoURL} alt="" className="h-[30px] w-[30px] rounded-full"/>

              </NavLink>
            </li>
          </>
        ) : (
          <>
            <li>
              <NavLink
                to="auth/login"
                className={(obj) => {
                  let { isActive } = obj;
                  return `py-2 px-4 rounded-lg cursor-pointer hover:bg-blue-800 ${
                    isActive && "bg-blue-600"
                  } `; //using template string in backticks
                }}
              >
                Login
              </NavLink>
            </li>
            <li>
              <NavLink
                to="auth/register"
                className={(obj) => {
                  let { isActive } = obj;
                  return `py-2 px-4 rounded-lg cursor-pointer hover:bg-blue-800 ${
                    isActive && "bg-blue-600"
                  } `; //using template string in backticks
                }}
              >
                Register
              </NavLink>
            </li>
          </>
        )}
      </ul>
    </aside>
  );
};

export default Menu;