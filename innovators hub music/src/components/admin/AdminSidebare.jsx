import React from 'react'
import { ImProfile } from 'react-icons/im';
import { MdAccountCircle } from 'react-icons/md';
import { NavLink } from 'react-router-dom';
import { BiPhotoAlbum } from "react-icons/bi";

const AdminSidebar = () => {
  return (
    <div className="h-[calc(100vh-70px)]  sticky top-[0] w-[20%] bg-gradient-to-br from-gray-900 to-gray-800 p-6 text-white shadow-lg rounded-r-xl shrink-0 border-r-4 border-gray-700 overflow-y-hidden">
      <ul className="flex flex-col gap-2">
        <li>
          <NavLink
            to="/admin"
            end
            className={(obj) => {
              let { isActive } = obj;
              return `flex items-center gap-2 py-4 px-5 rounded-lg cursor-pointer transition-all hover:bg-blue-700 w-[100%] font-semibold ${
                isActive
                  ? "bg-blue-600 border-l-4 border-blue-400 shadow-md"
                  : ""
              } `;
            }}
          >
            <span className="text-2xl text-gray-400 transition-all duration-300 hover:scale-110 hover:text-blue-400">
              <MdAccountCircle />
            </span>
            <span>DashBoard</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/admin/add-album"
            end
            className={(obj) => {
              let { isActive } = obj;
              return `flex items-center mt-3 gap-2 py-4 px-5 rounded-lg cursor-pointer transition-all hover:bg-blue-700 w-[100%] font-semibold ${
                isActive
                  ? "bg-blue-600 border-l-4 border-blue-400 shadow-md"
                  : ""
              } `;
            }}
          >
            <span className="text-2xl text-gray-400 transition-all duration-300 hover:scale-110 hover:text-blue-400">
              <BiPhotoAlbum />
            </span>
            <span>Add Album</span>
          </NavLink>
        </li>
      </ul>
    </div>
  );
}

export default AdminSidebar