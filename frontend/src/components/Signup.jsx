import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
const BASE_URL = import.meta.env.VITE_BACKEND_URL;

export const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const { name, email, password } = formData;

  const handleChangeText = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${BASE_URL}/user/register`,
        {
          fullname: name,
          email,
          password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        },
      );
      console.log(res.data);
      if (res.data.success) {
        setFormData({
          name: "",
          email: "",
          password: "",
        });
        navigate("/login");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.success(error.response.data.message);
    }
  };
  return (
    <div className="flex items-center justify-center w-screen h-[90vh]">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex flex-col gap-3 bg-white p-4 w-[30%]"
      >
        <h1 className="font-bold text-2xl">SIGNUP</h1>
        <input
          type="text"
          name="name"
          placeholder="Name"
          className="border border-gray-400 rounded-md px-2 py-1"
          value={name}
          onChange={handleChangeText}
        />
        <input
          type="text"
          name="email"
          placeholder="Email"
          className="border border-gray-400 rounded-md px-2 py-1"
          value={email}
          onChange={handleChangeText}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="border border-gray-400 rounded-md px-2 py-1"
          value={password}
          onChange={handleChangeText}
        />
        <button
          type="submit"
          className="bg-gray-800 p-2 my-2 hover:cursor-pointer"
        >
          Signup
        </button>
        <p>
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};
