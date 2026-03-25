import { RxCross2 } from "react-icons/rx";
import { useDispatch, useSelector } from "react-redux";
import { setOpen } from "../redux/appSlice";
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import useGetAllEmails from "../hooks/useGetAllEmails";
const BASE_URL = import.meta.env.VITE_BACKEND_URL;

export const SendEmail = () => {
  const fetchEmails = useGetAllEmails();
  const dispatch = useDispatch();
  const { open } = useSelector((store) => store.app);
  const [input, setInput] = useState({
    to: "",
    subject: "",
    message: "",
  });
  const { to, subject, message } = input;

  const InputHandler = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${BASE_URL}/email/create`, input, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      console.log(res.data);

      if (res.data.success) {
        fetchEmails();
        dispatch(setOpen(false));
        setInput({
          to: "",
          subject: "",
          message: "",
        });
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };
  return (
    <div
      className={`${open ? "block" : "hidden"} bg-white max-w-6xl shadow-xl shadow-slate-600 rounded-t-md`}
    >
      <div className="flex items-center justify-between px-3 py-2 bg-[#f2f6fc]">
        <h1>New Message</h1>
        <div
          onClick={() => {
            dispatch(setOpen(false));
          }}
          className="p-2 rounded-full hover:bg-gray-200 hover:cursor-pointer"
        >
          <RxCross2 size={"20px"} />
        </div>
      </div>
      <form
        onSubmit={(e) => submitHandler(e)}
        className="flex flex-col p-3 gap-2"
      >
        <input
          type="text"
          placeholder="To"
          name="to"
          id=" to"
          className="outline-none py-1"
          value={to}
          onChange={InputHandler}
        />
        <input
          type="text"
          placeholder="Subject"
          name="subject"
          id="subject"
          className="outline-none py-1"
          value={subject}
          onChange={InputHandler}
        />
        <textarea
          rows={"10"}
          cols={"30"}
          className="outline-none py-1"
          name="message"
          value={message}
          onChange={InputHandler}
        ></textarea>
        <button className="bg-blue-700 rounded-full w-fit py-1 px-5 hover:cursor-pointer">
          Send
        </button>
      </form>
    </div>
  );
};
