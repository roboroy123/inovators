import React, { useContext, useState } from "react";
import { AuthContextAPI } from "./../../context/AuthContext";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";
import { updateProfile } from "firebase/auth";
import Spinner from "../../helpers/Spinner";


const Upadatepicture = () => {
  let [picture, setpicture] = useState(null);
  let [preview, setpreview] = useState(null);
  let {authuser, setauthuser} = useContext(AuthContextAPI);
  let navigate = useNavigate();
  let [loading, setloading] = useState(false);

  let handlechange = (e) => {
    // console.dir(e.target.files[0]);
    let file = e.target.files[0];
    setpicture(file);

    if (file) {
      let url = URL.createObjectURL(file);
      // file is object
      console.log(url);
      setpreview(url);
    }
  };

  let handlesubmit = async (e) => {
    e.preventDefault();
    setloading(!loading);
    try {
      if (!picture) {
        toast.success("select a photo");
        return;
      } else {
        let data = new FormData();
        data.append("file", picture);
        data.append("upload_preset", "Innovators hub music");
        let response = await fetch(
          "https://api.cloudinary.com/v1_1/dnjzbcrh4/image/upload",
          {
            method: "POST",
            body: data,
          }
        );
        let result = await response.json();
        console.log(result);
        await updateProfile(authuser, {
          photoURL: result.url,
        });
        toast.success("Photo updated");
        navigate("/user-profile");
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setloading(false);
    }
  };

  return (
    <section className="h-[100%] w-[100%] flex justify-center items-center ">
      <article className="min-h-[300px] w-[40%] bg-zinc-800 rounded-xl p-4 ">
        <h2 className="text-white text-center ">Update Profile Picture</h2>
        <div className="h-32 w-32 bg-gray-800 rounded-full m-auto mt-3">
          {preview ? (
            <img src={preview} className="h-[100%] w-[100%] rounded-full " />
          ) : (
            <div className="h-[100%] w-[100%] flex items-center justify-center ">
              No file Selected
            </div>
          )}
        </div>
        
        <form className="flex flex-col gap-5 mt-5" onSubmit={handlesubmit}>
          <label
            htmlFor="picture"
            className="bg-neutral-400 rounded-md h-8 text-center hover:cursor-pointer border-dotted hover:border-white border-2"
          >
            Select a Photo{" "}
          </label>
          <input
            type="file"
            id="picture"
            className="hidden"
            onChange={handlechange}
            name="picture"
            accept="image/*"
          />
          <button className="bg-blue-500 rounded-md border-2  hover:cursor-pointer  ">
            Upload Photo
          </button>
        </form>
      </article>
      {loading && <Spinner/>}
    </section>
  );
};

export default Upadatepicture;