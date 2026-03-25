import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { setAuthUser } from "../redux/appSlice";
const BASE_URL = import.meta.env.VITE_BACKEND_URL;

export const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const { email, password } = formData;

  const handleChangeText = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${BASE_URL}/user/login`, formData, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      console.log(res.data);

      if (res.data.success) {
        dispatch(setAuthUser(res.data.user));
        setFormData({
          email: "",
          password: "",
        });
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.data.message);
    }
  };
  return (
    <div className="flex items-center justify-center w-screen h-[90vh]">
      <form
        onSubmit={(e) => submitHandler(e)}
        className="flex flex-col gap-3 bg-white p-4 w-[30%]"
      >
        <h1 className="font-bold text-2xl">LOGIN</h1>
        <input
          type="email"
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
          Login
        </button>
        <p>
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-600">
            SignUp
          </Link>
        </p>
      </form>
    </div>
  );
};
