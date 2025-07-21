import React,{useState,useEffect} from "react";
import {
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaTelegram,
  FaWhatsapp,
} from "react-icons/fa";
import { AiOutlineCopy, AiOutlineArrowLeft } from "react-icons/ai";

const SocialMediaIcons = () => {
  const [currentUrl, setCurrentUrl] = useState("");

  useEffect(() => {
    // This will only run on the client-side
    if (typeof window !== "undefined") {
      setCurrentUrl(window.location.href);
    }
  }, []);
  const socialLinks = [
    {
      icon: <FaWhatsapp />,
      url: `https://wa.me/?text=${encodeURIComponent(currentUrl)}`,
      bgColor: "bg-green-100",
      iconColor: "text-green-500",
    },
    {
      icon: <FaFacebook />,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        currentUrl
      )}`,
      bgColor: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      icon: <FaTwitter />,
      url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(
        currentUrl
      )}`,
      bgColor: "bg-blue-100",
      iconColor: "text-blue-400",
    },
    {
      icon: <FaLinkedin />,
      url: `https://www.linkedin.com/showcase/ambitfinvest/?mini=true&url=${encodeURIComponent(
        currentUrl
      )}`,
      bgColor: "bg-blue-100",
      iconColor: "text-blue-700",
    },
    {
      icon: <FaTelegram />,
      url: `https://t.me/share/url?url=${encodeURIComponent(currentUrl)}`,
      bgColor: "bg-blue-100",
      iconColor: "text-blue-500",
    },
    {
      icon: <AiOutlineCopy />,
      url: "#",
      bgColor: "bg-gray-100",
      iconColor: "text-gray-600",
      onClick: () => {
        navigator.clipboard.writeText(currentUrl);
        alert("URL copied to clipboard!");
      },
    }, // Copy icon
    {
      icon: <AiOutlineArrowLeft />,
      url: "#",
      bgColor: "bg-gray-100",
      iconColor: "text-gray-600",
      onClick: () => {
        window.history.back();
      },
    }, // Arrow icon
  ];

  return (
    <div className="flex space-x-4 my-6">
      {socialLinks.map((social, index) => (
        <a
          key={index}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`rounded-full p-2 ${social.bgColor} hover:opacity-80`}
          style={{ display: "inline-block" }}
          onClick={
            social.onClick
              ? (e) => {
                  e.preventDefault();
                  social.onClick();
                }
              : null
          }
        >
          <div className={`${social.iconColor} text-xl`}>{social.icon}</div>
        </a>
      ))}
    </div>
  );
};

export default SocialMediaIcons;
