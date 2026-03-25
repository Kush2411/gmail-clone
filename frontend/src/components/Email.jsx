import { MdCropSquare, MdOutlineStarBorder } from "react-icons/md";
import { useNavigate } from "react-router-dom";
export const Email = ({ emails }) => {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => {
        navigate(`/mail/${emails._id}`);
      }}
      className="flex items-center justify-between border-b border-gray-200 px-4 py-3 text-sm hover:cursor-pointer hover:shadow-md"
    >
      <div className="flex items-center gap-3">
        <div className="text-gray-400">
          <MdCropSquare size={"20px"} />
        </div>
        <div className="text-gray-400">
          <MdOutlineStarBorder size={"20px"} />
        </div>
        <div>
          <h1 className="font-semibold">{emails.subject}</h1>
        </div>
      </div>
      <div className="flex-1 ml-4">
        <p>
          {emails.message}
        </p>
      </div>
      <div className="flex-none text-gay text-sm">12 days ago</div>
    </div>
  );
};
