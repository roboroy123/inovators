import React, { useContext } from "react";
import { AlbumContextAPI } from "../../context/AlbumContext";
import Spinner from "../../helpers/Spinner";
import { NavLink } from "react-router-dom";

const Dashboard = () => {
  let { albums, isLoading } = useContext(AlbumContextAPI);

  return (
    <div className="p-8 w-[80%] mx-auto">
      <div className="flex items-center mb-8">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-gray-500 bg-clip-text text-transparent">
          Albums
        </h2>
       
      </div>

      <section className="mt-6 flex gap-6 overflow-x-auto scrollbar-hide pb-4">
        {albums.map((album) => {
          return (
            <NavLink
              to="/album-details"
              state={{ album }}
              key={album.albumId}
              className="group relative p-0 bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 shrink-0 border-2 border-slate-700 hover:border-cyan-400"
            >
              <div className="relative">
                <img
                  src={album.albumPoster}
                  alt=""
                  className="w-[200px] h-[200px]  group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <h3 className="text-white font-bold text-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {album.albumTitle}
                  </h3>
                </div>
              </div>
            </NavLink>
          );
        })}
      </section>

      {isLoading && (
        <div className="flex justify-center mt-12">
          <Spinner />
        </div>
      )}
    </div>
  );
};

export default Dashboard;