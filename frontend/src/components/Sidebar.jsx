import { IoMdStar } from "react-icons/io";
import { LuPencil } from "react-icons/lu";
import {
  MdInbox,
  MdOutlineArrowDownward,
  MdOutlineDrafts,
  MdOutlineWatchLater,
} from "react-icons/md";
import { TbSend2 } from "react-icons/tb";
import { useDispatch, useSelector } from "react-redux";
import { setOpen } from "../redux/appSlice";

const sidebarItems = [
  {
    icon: <MdInbox size={"20px"} />,
    text: "Inbox",
  },
  {
    icon: <IoMdStar size={"20px"} />,
    text: "Starred",
  },
  {
    icon: <MdOutlineWatchLater size={"20px"} />,
    text: "Snoozed",
  },
  {
    icon: <TbSend2 size={"20px"} />,
    text: "Sent",
  },
  {
    icon: <MdOutlineDrafts size={"20px"} />,
    text: "Drafts",
  },
  {
    icon: <MdOutlineArrowDownward size={"20px"} />,
    text: "More",
  },
];

export const Sidebar = () => {
  const {open} = useSelector((store) => store.app);
  const dispatch = useDispatch();
  return (
    <div className="w-[15%]">
      <div className="p-3">
        <button
          onClick={() => {
            dispatch(setOpen(!open));
          }}
          className="flex items-center gap-2 bg-[#c2e7ff] p-4 rounded-2xl hover:shadow-md cursor-pointer"
        >
          <LuPencil size={"24px"} />
          Compose
        </button>
      </div>
      <div className="text-gray-600">
        {sidebarItems.map((item, index) => {
          return (
            <div
              key={index}
              className="flex items-center pl-6 py-1 rounded-r-full gap-4 my-2 hover:bg-gray-200 cursor-pointer"
            >
              {item.icon}
              <p>{item.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
