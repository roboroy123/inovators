import React from 'react'
import { NavLink } from 'react-router-dom'
import { MdAccountBox } from "react-icons/md";
import { ImProfile } from "react-icons/im";
import { RiLockPasswordLine } from "react-icons/ri";
import { MdAddAPhoto } from "react-icons/md";

const UserSidebar = () => {
  return (
    <div className="h-[100%] w-[20%] bg-slate-600 px-4 py-8 shrink-0">
      <ul className="flex flex-col gap-2">
        <li>
          <NavLink
            to="/user-profile"
            end
            className={(obj) => {
              let { isActive } = obj;
              return `py-2 px-4 rounded-lg cursor-pointer hover:bg-blue-800 flex items-center gap-2 p-2 w-[100%] text-lg ${
                isActive && "bg-blue-700"
              }`;
            }}
          >
            <span className="h-[15px] w-[15px]">
              <MdAccountBox />
            </span>
            <span>My Account</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/user-profile/update-picture"
            className={(obj) => {
              let { isActive } = obj;
              return `py-2 px-4 rounded-lg cursor-pointer hover:bg-blue-800 flex items-center gap-2 p-2 w-[100%] text-lg ${
                isActive && "bg-blue-700"
              }`;
            }}
          >
            <span className="h-[15px] w-[15px]">
              <MdAddAPhoto />
            </span>
            <span> Update Picture</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/user-profile/update-profile"
            className={(obj) => {
              let { isActive } = obj;
              return `py-2 px-4 rounded-lg cursor-pointer hover:bg-blue-800 flex items-center gap-2 p-2 w-[100%] text-lg ${
                isActive && "bg-blue-700"
              }`;
            }}
          >
            <span className="h-[15px] w-[15px]">
              <ImProfile />
            </span>
            <span>Update Profile</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/user-profile/update-password"
            className={(obj) => {
              let { isActive } = obj;
              return `py-2 px-4 rounded-lg cursor-pointer hover:bg-blue-800 flex items-center gap-2 p-2 w-[100%] text-lg ${
                isActive && "bg-blue-700"
              }`;
            }}
          >
            <span className="h-[15px] w-[15px]">
              <RiLockPasswordLine />
            </span>
            <span> Update Password</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/user-profile/delete-account"
            className={(obj) => {
              let { isActive } = obj;
              return `py-2 px-4 rounded-lg cursor-pointer hover:bg-red-800 flex items-center gap-2 p-2 w-[100%] text-lg ${
                isActive && "bg-red-700"
              }`;
            }}
          >
            <span className="h-[15px] w-[15px]">
              <RiLockPasswordLine />
            </span>
            <span>Delete Account</span>
          </NavLink>
        </li>
      </ul>
    </div>
  );
}

export default UserSidebar