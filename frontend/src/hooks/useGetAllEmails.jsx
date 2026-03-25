// useGetAllEmails.js
import axios from "axios";
import { useDispatch } from "react-redux";
import { setEmail } from "../redux/appSlice";

const BASE_URL = import.meta.env.VITE_BACKEND_URL;

const useGetAllEmails = () => {
  const dispatch = useDispatch();

  const fetchEmails = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/email/get`, {
        withCredentials: true,
      });
      dispatch(setEmail(res.data.data));
    } catch (error) {
      console.log(error);
    }
  };

  return fetchEmails;
};

export default useGetAllEmails;
