import { useState } from "react";
import toast from "react-hot-toast";

import {
  registerUser,
} from "../services/authService";

import { useNavigate } from "react-router-dom";

function Register() {

  const navigate =
    useNavigate();

  const [form, setForm] =
    useState({
      name: "",
      email: "",
      password: "",
    });

  const handleChange = (
    e
  ) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      try {
        await registerUser(
          form
        );

        toast.success(
          "Registration Successful"
        );

        navigate(
          "/login"
        );
      } 
      
      catch (error) {
  console.log(error);

  toast.error(
    "Registration Failed"
  );
}
    };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <form
        onSubmit={
          handleSubmit
        }
        className="bg-white p-8 rounded-xl shadow-lg w-96"
      >

        <h2 className="text-3xl font-bold mb-5 text-center">

          Register

        </h2>

        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={
            handleChange
          }
          className="border p-3 w-full rounded-lg mb-4"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={
            handleChange
          }
          className="border p-3 w-full rounded-lg mb-4"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={
            handleChange
          }
          className="border p-3 w-full rounded-lg mb-4"
        />

        <button
          className="bg-green-600 text-white w-full py-3 rounded-lg"
        >
          Register
        </button>

      </form>

    </div>
  );
}

export default Register;