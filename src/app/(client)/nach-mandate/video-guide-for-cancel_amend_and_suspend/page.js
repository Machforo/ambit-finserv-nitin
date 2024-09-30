"use client";
import axios from "axios";
import FAQComponent from "@/src/components/FAQComponent";
import usePostQuery from "@/src/hooks/postQuery.hook";
import { useEffect, useState } from "react";
import apiUrls from "@/src/apis/urls";
import { toast, ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import { Loading } from "@/src/components/shared/Loading";
import moment from "moment";
import { Icon } from "@chakra-ui/icons";
import VideoComponent from "@/src/components/videoComponent";
import NewsLetter from "@/src/components/newsLetter";

const Modal = ({ onClose, children }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white p-6 rounded-lg shadow-lg relative w-full max-w-2xl">
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
          onClick={onClose}
        >
          &times;
        </button>
        {children}
      </div>
    </div>
  );
};

const VideoForCancel = () => {
  return (
    <div>
      <div className="flex flex-col p-4 bg-white rounded-lg shadow-inner border mt-40 mb-8 mx-2 md:max-w-5xl md:mx-auto">
        <VideoComponent url={"https://ambittestbucket.s3.eu-north-1.amazonaws.com/cancel_amend_suspend.MP4"}/>
      </div>
    </div>
  );
};

export default VideoForCancel;
