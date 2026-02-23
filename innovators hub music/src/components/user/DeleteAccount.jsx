import React, { useContext, useState } from "react";
import toast from "react-hot-toast";
import { AuthContextAPI } from "../../context/AuthContext";
import { deleteUser } from "firebase/auth";
import { deleteDoc, doc } from "firebase/firestore";
import { __DB } from "../../backend/FirebaseConfig";
import { useNavigate } from "react-router-dom";

const DeleteAccount = () => {
  let [text, setText] = useState("");
  let { authUser } = useContext(AuthContextAPI);
  let navigate = useNavigate();

  let handleChange = (e) => {
    setText(e.target.value);
  };

  let handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!authUser) {
        toast.error("No authenticated user found.");
        return;
      }

      if (
        typeof text !== "string" ||
        text.toLowerCase().trim() !== "delete account"
      ) {
        toast.error("Please type 'Delete Account' correctly.");
        return;
      }

      let user_collection = doc(__DB, "user-profile", authUser?.uid);

      await deleteDoc(user_collection);
      await deleteUser(authUser);

      toast.success("Successfully Deleted the Account");
      navigate("/auth/register");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <section className="h-[100%] w-[100%] flex items-center justify-center">
      <article className="min-h-[400px] w-[60%] bg-slate-900 rounded-xl p-4">
        <h2 className="text-center text-2xl">Delete Account</h2>
        <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
          <div>
            <h3>Are you sure??you want to delete the account??</h3>
            <h3>If yes,Enter Delete Account!</h3>
          </div>
          <input
            type="text"
            placeholder="delete Account"
            className="outline-none bg-white py-2 px-4 rounded-lg text-black w-full"
            onChange={handleChange}
            name="text"
            value={text}
          ></input>
          <button className="py-2 w-[100%] font-semibold rounded-lg bg-red-600 cursor-pointer hover:bg-red-500">
            Delete Account
          </button>
        </form>
      </article>
    </section>
  );
};

export default DeleteAccount;