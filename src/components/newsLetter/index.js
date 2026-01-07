"use client";
import apiUrls from "@/src/apis/urls";
import usePostQuery from "@/src/hooks/postQuery.hook";
import { useState } from "react";
import { CiMail } from "react-icons/ci";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const NewsLetter = () => {
  const [email, setEmail] = useState("");
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const isValidEmail = (email) => {
    //const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  };
  const subscriptionsHandler = async () => {
    if (!isValidEmail(email)) {
      toast.error("Please Enter Correct Email", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: { marginTop: "60px" },
      });
      return;
    }
    postQuery({
      url: apiUrls?.subscriptions.addSubscriptions,
      postData: { email },
      onSuccess: () => {
        toast.success("Subscribed Successfully", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          style: { marginTop: "60px" },
        });
        setEmail("");
      },
      onFail: (error) => {
        // Check if the error is due to email already being subscribed
        if (error?.response?.status === 409 || 
            error?.message?.includes('already subscribed') ||
            error?.response?.data?.message?.includes('already subscribed')) {
          toast.error("This email is already subscribed to our newsletter", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            style: { marginTop: "60px" },
          });
        } else {
          // Generic error for other cases
          toast.error("This email is already subscribed to our newsletter", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            style: { marginTop: "60px" },
          });
        }
      },
    });
  };
  const bg = "./bg-shape.png";
  return (
    <div className="relative w-full ">
      <div className="btn-4 w-[90%] md:w-[80%] bg-[#853047]/90 z-10 h-60 sm:h-52 mx-auto rounded-3xl px-6 md:px-12 py-8 md:py-16 absolute top-24">
        <div className="flex h-full justify-center gap-3 sm:justify-between items-center flex-col sm:flex-row text-center sm:text-left">
          <div>
            <p className="text-white text-xl sm:text-2xl">
              Stay up-to-date with our
            </p>
            <p className="text-white font-medium text-xl sm:text-2xl">
              <span className="font-bold text-2xl sm:text-4xl capitalize">
                Newsletter
              </span>
            </p>
          </div>
          <div className=" flex h-16 w-[250px]  sm:w-[500px]">
            <div className="relative flex mx-auto  h-16 w-[90%] sm:w-[500px]">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-full px-4 py-4 rounded-lg focus:outline-none"
                placeholder="Enter Email Address"
              />
              <div
                onClick={subscriptionsHandler}
                className="absolute right-2 top-3 sm:top-1.5 px-2 sm:px-6 py-1 sm:py-3 space-x-2 rounded-lg flex justify-center items-center bg-[#F00402] text-lg sm:text-xl text-white"
              >
                <CiMail />
                <span className="cursor-pointer">Subscribe</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default NewsLetter;
