import { Email } from "./Email";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import useGetAllEmails from "../hooks/useGetAllEmails";

export const Emails = () => {
  const { email } = useSelector((store) => store.app);
  const fetchEmails = useGetAllEmails();
  useEffect(() => {
    fetchEmails();
  }, []);

  return (
    <div>
      {email &&
        email.map((emails) => <Email key={emails._id} emails={emails} />)}
    </div>
  );
};
