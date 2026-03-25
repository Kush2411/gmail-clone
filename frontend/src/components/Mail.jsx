import axios from "axios";
import { useEffect } from "react";
import { BiArchiveIn } from "react-icons/bi";
import { IoMdArrowBack, IoMdMore } from "react-icons/io";
import {
  MdDeleteOutline,
  MdKeyboardArrowLeft,
  MdKeyboardArrowRight,
  MdOutlineAddTask,
  MdOutlineDriveFileMove,
  MdOutlineMarkEmailUnread,
  MdOutlineReport,
} from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { setSelectedEmails } from "../redux/appSlice";
import toast from "react-hot-toast";
const BASE_URL = import.meta.env.VITE_BACKEND_URL;

export const Mail = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const dispatch = useDispatch();
  useEffect(() => {
    const fetchEmails = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/email/get/${id}`, {
          withCredentials: true,
        });
        dispatch(setSelectedEmails(res.data.data));
      } catch (error) {
        console.log(error);
      }
    };
    fetchEmails();
  }, [id, dispatch]);
  const { selectedEmails } = useSelector((store) => store.app);

  const deleteEmail = async () => {
    try {
      const res = await axios.delete(`${BASE_URL}/email/${id}`, {
        withCredentials: true,
      });
      if (res.data.success) {
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="flex-1 bg-white rounded-xl mx-5">
      <div className="flex items-center justify-between px-4">
        <div className="flex items-center justify-center gap-2 text-gray-700 py-2">
          <div
            className="p-2 rounded-full hover:bg-gray-200 hover:cursor-pointer"
            onClick={() => navigate("/")}
          >
            <IoMdArrowBack size={"20px"} />
          </div>
          <div className="p-2 rounded-full hover:bg-gray-200 hover:cursor-pointer">
            <BiArchiveIn size={"20px"} />
          </div>
          <div className="p-2 rounded-full hover:bg-gray-200 hover:cursor-pointer">
            <MdOutlineReport size={"20px"} />
          </div>
          <div
            onClick={deleteEmail}
            className="p-2 rounded-full hover:bg-gray-200 hover:cursor-pointer"
          >
            <MdDeleteOutline size={"20px"} />
          </div>
          <div className="p-2 rounded-full hover:bg-gray-200 hover:cursor-pointer">
            <MdOutlineMarkEmailUnread size={"20px"} />
          </div>
          <div className="p-2 rounded-full hover:bg-gray-200 hover:cursor-pointer">
            <MdOutlineAddTask size={"20px"} />
          </div>
          <div className="p-2 rounded-full hover:bg-gray-200 hover:cursor-pointer">
            <MdOutlineDriveFileMove size={"20px"} />
          </div>
          <div className="p-2 rounded-full hover:bg-gray-200 hover:cursor-pointer">
            <IoMdMore size={"20px"} />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span>1 to 50</span>
          <MdKeyboardArrowLeft size={"24px"} />
          <MdKeyboardArrowRight size={"24px"} />
        </div>
      </div>
      <div className="h-[80vh] overflow-y-auto p-4">
        <div className="flex justify-between bg-white items-center gap-1">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-medium">
              {selectedEmails?.subject || null}
            </h1>
            <span className="text-sm bg-gray-200 rounded-md px-2">inbox</span>
          </div>
          <div className="flex-none text-gray-400 my-5 text-sm">
            <p>12 days ago</p>
          </div>
        </div>
        <div className="text-gray-500 text-sm">
          <h1>{selectedEmails?.to || null}</h1>
          <span>to me</span>
        </div>
        <div className="my-10">
          <p>{selectedEmails?.message || null}</p>
        </div>
      </div>
    </div>
  );
};
