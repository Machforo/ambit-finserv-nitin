import React from "react";
import logo from "../../assets/images/logo.png";
import Image from "next/image";
import { FaFacebook } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaPhone } from "react-icons/fa6";
import { CiMail } from "react-icons/ci";
import { IoLocationOutline } from "react-icons/io5";
import { FaLinkedin } from "react-icons/fa";
import FooterItem from "./FooterItem";
import Link from "next/link";
export default function Footer() {
  return (
    // <div className=" relative md:pt-24 md:max-h-screen md:max-w-screen bg-[#fdf2de] flex flex-col justify-center items-center">
    //   <div className="h-[80%] w-full m-auto space-y-4 md:space-y-0  md:flex justify-center p-5 pt-10 pb-4">
    //     <div className="space-y-10 md:mr-28 mt-44 md:mt-0 ">
    //       <div className="">
    //         <Image className="w-48 " src={logo} style={{ width: "" }} />
    //       </div>

    //       <div className="flex space-x-5 md:justify-center  pl-2 md:pl-8">
    //         <a target="_blank" href="https://www.facebook.com/ambitfinvest">
    //           <FaFacebook
    //             size={30}
    //             className="hover:scale-110 transition-all duration-150 cursor-pointer"
    //           />
    //         </a>
    //         <a
    //           target="_blank"
    //           href="https://www.instagram.com/ambitfinvestofficial?igshid=MzRlODBiNWFlZA%3D%3D"
    //         >
    //           <FaInstagramSquare
    //             size={30}
    //             className="hover:scale-110 transition-all duration-150 cursor-pointer"
    //           />
    //         </a>
    //         <a
    //           target="_blank"
    //           href="https://www.linkedin.com/company/ambit-private-limited/?originalSubdomain=in"
    //         >
    //           <FaLinkedin
    //             fill="black"
    //             size={30}
    //             className="hover:scale-110 transition-all duration-150 cursor-pointer"
    //           />
    //         </a>
    //       </div>
    //     </div>
    //     <div className="space-y-2 px-4 md:ml-[90px] ">
    //       <div className="text-2xl md:-ml-5  text-left ">Quick links</div>
    //       <div>
    //         <ul className="text-md ml-5 md:ml-0 space-y-2.5 list-disc">
    //           <FooterItem title={"About Us"} />
    //           <FooterItem
    //             title={"Regulatory Information"}
    //             link="RegulatoryInformation"
    //           />
    //           <FooterItem title={"Teams"} link="/team" />
    //           <FooterItem title={"News & Media"} />
    //           <FooterItem title={"Blogs"} link="/blog" />
    //           <FooterItem title={"Careers"} link="/career" />
    //           {/* <FooterItem title={"Awards"} link="/awards" /> */}
    //           <FooterItem title={"E-auction"} link="/e-auction" />
    //         </ul>
    //       </div>
    //     </div>
    //     <div className="space-y-2 px-4 md:ml-16 ">
    //       <div className="text-2xl  text-left">Services</div>
    //       <div>
    //         <ul className="text-md   space-y-2">
    //           <FooterItem title={"Vyapar Loan"} link="vyapar-loan" />
    //           <FooterItem title={"Udyam Loan"} link="loan" />
    //           <FooterItem title={"Parivahan Loan"} link="parivahan-loan" />
    //         </ul>
    //       </div>
    //     </div>
    //     <div className="space-y-2 px-4 pb-12 md:pb-0 w-fit md:ml-0">
    //       <div className="text-2xl  text-left">Contact Us</div>
    //       <div className="  ">
    //         <ul className="space-y-2 text-md ">
    //           <li className="flex items-center space-x-2">
    //             <FaPhone fill="black" />
    //             <span className="hover:text-[#F30402] duration-600">
    //               +91 9115998000
    //             </span>
    //           </li>
    //           <li className="flex items-center space-x-2">
    //             <CiMail fill="black" />
    //             <span className="hover:text-[#F30402] duration-600">
    //               info.retail@ambit.com
    //             </span>
    //           </li>
    //           <li className="flex items-center space-x-2">
    //             <IoLocationOutline fill="black" />
    //             <span className="hover:text-[#F30402] duration-600">
    //               Kanakia Wall Street - 5th floor, A <br />
    //               506-510, Andheri-Kurla Road, Andheri <br />
    //               East, Mumbai-400093
    //             </span>
    //           </li>
    //         </ul>
    //       </div>
    //     </div>
    //   </div>
    //   <div className="w-screen  border-b border-b-black">
    //     <div className=" font-semibold md:ml-28">
    //       In partnership with Daiwa, over 120 years of excellence.
    //     </div>
    //     <div className="text-gray-500 text-[12px] md:ml-28">
    //       Corporate Identification Number (CIN): U65999MH2006PTC163257
    //     </div>
    //   </div>
    //   <div
    //     className="bg-[#fdf2de]  text-black py-6 text-center  "
    //     style={{ width: "100vw" }}
    //   >
    //     <p className="relative">
    //       <b>&copy; Copyright 2024 by AmbitFinvest</b>
    //       <Link
    //         className=" font-semibold  absolute right-32"
    //         href="/privacy-policy"
    //       >
    //         Privacy Policy
    //       </Link>
    //     </p>
    //   </div>
    // </div>
    <div className="relative pt-16 md:pt-24 md:max-h-screen md:max-w-screen bg-[#fdf2de] flex flex-col justify-center items-center">
      <div className="h-full md:h-[80%] w-full m-auto space-y-4 md:space-y-0 md:flex justify-center p-5 pt-10 pb-4">
        <div className="space-y-10 md:mr-28 md:mt-0 text-center md:text-left">
          <div>
            <Image className="w-48" src={logo} style={{ width: "" }} />
          </div>

          <div className="flex md:justify-start space-x-5 md:pl-8">
            <a target="_blank" href="https://www.facebook.com/ambitfinvest">
              <FaFacebook
                size={30}
                className="hover:scale-110 transition-all duration-150 cursor-pointer"
              />
            </a>
            <a
              target="_blank"
              href="https://www.instagram.com/ambitfinvestofficial?igshid=MzRlODBiNWFlZA%3D%3D"
            >
              <FaInstagramSquare
                size={30}
                className="hover:scale-110 transition-all duration-150 cursor-pointer"
              />
            </a>
            <a
              target="_blank"
              href="https://www.linkedin.com/company/ambit-private-limited/?originalSubdomain=in"
            >
              <FaLinkedin
                fill="black"
                size={30}
                className="hover:scale-110 transition-all duration-150 cursor-pointer"
              />
            </a>
          </div>
        </div>
        <div className="flex space-x-10 sm:space-x-0">
          <div className="space-y-2 md:px-4 text-center md:text-left">
            <div className="text-2xl text-left">Quick links</div>
            <div>
              <ul className="text-md ml-0 md:ml-5 space-y-2.5 md:list-disc">
                <FooterItem title={"About Us"} link="/about-us" />
                <FooterItem
                  title={"Regulatory Information"}
                  link="RegulatoryInformation"
                />
                <FooterItem title={"Teams"} link="/team" />
                <FooterItem title={"News & Media"} />
                <FooterItem title={"Blogs"} link="/blog" />
                <FooterItem title={"Careers"} link="/career" />
                {/* <FooterItem title={"Awards"} link="/awards" /> */}
                <FooterItem title={"E-auction"} link="/e-auction" />
              </ul>
            </div>
          </div>
          <div className="space-y-2 md:px-4 text-center md:text-left">
            <div className="text-2xl text-left">Services</div>
            <div>
              <ul className="text-md space-y-2">
                <FooterItem title={"Vyapar Loan"} link="/vyapar-loan" />
                <FooterItem title={"Udyam Loan"} link="/loan" />
                <FooterItem title={"Parivahan Loan"} link="/parivahan-loan" />
              </ul>
            </div>
          </div>
        </div>
        <div className="space-y-2 md:px-4 pb-12 md:pb-0 text-center md:text-left">
          <div className="text-2xl text-left">Contact Us</div>
          <div className="">
            <ul className="space-y-2 text-md">
              <li className="flex items-center space-x-2">
                <FaPhone fill="black" />
                <span className="hover:text-[#F30402] duration-600">
                  +91 9115998000
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <CiMail fill="black" />
                <span className="hover:text-[#F30402] duration-600">
                  info.retail@ambit.com
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <IoLocationOutline fill="black" />
                <span className="hover:text-[#F30402] text-left duration-600">
                  Kanakia Wall Street - 5th floor, A <br />
                  506-510, Andheri-Kurla Road, Andheri <br />
                  East, Mumbai-400093
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="w-full border-b border-b-black">
        <div className="font-semibold ml-5 md:ml-44">
          In partnership with Daiwa, over 120 years of excellence.
        </div>
        <div className="text-gray-500 text-[12px] ml-5 md:ml-44">
          Corporate Identification Number (CIN): U65999MH2006PTC163257
        </div>
      </div>
      <div
        className="bg-[#fdf2de] text-black py-6 pl-5 md:text-center"
        style={{ width: "100vw" }}
      >
        <p className="relative">
          <b>&copy; Copyright 2024 by AmbitFinvest</b>
          <Link
            className="font-semibold absolute right-28 md:right-32"
            href="/privacy-policy"
          >
            Privacy Policy
          </Link>
        </p>
      </div>
    </div>
  );
}

// import React from "react";
// import Image from "next/image";
// import logo from "../../assets/images/logo.png";
// import { FaFacebookSquare, FaInstagram, FaLinkedin } from "react-icons/fa";
// import Facebook from "../../assets/images/facebook.svg";
// import Linkedin from "../../assets/images/linkedin.svg";
// import Instagram from "../../assets/images/instagram.svg";

// const Footer = () => {
//   return (
//     <div className="pt-48 bg-[#ecedef] ">
//       <div className="hidden sm:flex flex-col w-full">
//         <div className="flex">
//           <div className="logo w-[20%] flex justify-end -mt-4">
//             <Image alt="Logo"  alt="Logo"
//               className="mt-5 sm:-mt-7"
//               src={logo}
//               style={{ width: "300px" }}
//             />
//           </div>
//           <div className="list w-[80%]">
//             <ul className="list-none p-0 m-0 flex justify-start space-x-14 text-xl">
//               <li className="text-left hover:text-[#38393b] hover:scale-105 cursor-pointer font-semibold text-[#696a6c]">
//                 About Us
//               </li>
//               <li className="text-left hover:text-[#38393b] hover:scale-105 cursor-pointer font-semibold text-[#696a6c]">
//                 Regulatory Information
//               </li>
//               <li className="text-left hover:text-[#38393b] hover:scale-105 cursor-pointer font-semibold text-[#696a6c]">
//                 Teams
//               </li>
//               <li className="text-left hover:text-[#38393b] hover:scale-105 cursor-pointer font-semibold text-[#696a6c]">
//                 News & Media{" "}
//               </li>
//               <li className="text-left hover:text-[#38393b] hover:scale-105 cursor-pointer font-semibold text-[#696a6c]">
//                 Blogs{" "}
//               </li>
//               <li className="text-left hover:text-[#38393b] hover:scale-105  cursor-pointer font-semibold text-[#696a6c]">
//                 Careers
//               </li>
//             </ul>
//             <hr className="my-2 border-t border-gray-700" />
//           </div>
//         </div>

//         <div className="flex items-center mt-5">
//           <div className="Services   w-[20%] text-right pr-8 text-[#f30402] text-xl font-semibold -mt-4">
//             Services
//           </div>
//           <div className="list w-[80%]">
//             <ul className="list-none p-0 m-0 flex justify-start space-x-14 text-xl">
//               <li className="text-left hover:scale-105 hover:text-[#38393b] cursor-pointer font-semibold text-[#696a6c]">
//                 Vyapar Loan
//               </li>
//               <li className="text-left hover:scale-105 hover:text-[#38393b] cursor-pointer font-semibold text-[#696a6c]">
//                 Udyam Loan
//               </li>
//               <li className="text-left hover:scale-105 hover:text-[#38393b] cursor-pointer font-semibold text-[#696a6c]">
//                 Parivahan Loan
//               </li>
//             </ul>
//             <hr className="my-2 border-t border-gray-700" />
//           </div>
//         </div>

//         <div className="flex items-center mt-5">
//           <div className="contactUs w-[20%] text-right pr-8 text-[#f30402] text-xl font-semibold -mt-4">
//             Contact Us
//           </div>

//           <div className="list w-[80%]">
//             <ul className="list-none p-0 m-0 flex justify-start space-x-14 text-xl">
//               <li className="group flex items-center  hover:text-[#38393b] cursor-pointer font-semibold text-[#696a6c]">
//                 <svg
//                   style={{ color: "red" }}
//                   xmlns="http://www.w3.org/2000/svg"
//                   width="16"
//                   height="16"
//                   fill="currentColor"
//                   className="bi bi-telephone group-hover:scale-125 transition-all duration-150"
//                   viewBox="0 0 16 16"
//                 >
//                   <path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.6 17.6 0 0 0 4.168 6.608 17.6 17.6 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.68.68 0 0 0-.58-.122l-2.19.547a1.75 1.75 0 0 1-1.657-.459L5.482 8.062a1.75 1.75 0 0 1-.46-1.657l.548-2.19a.68.68 0 0 0-.122-.58zM1.884.511a1.745 1.745 0 0 1 2.612.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z" />
//                 </svg>
//                 <span className="ml-2 group-hover:scale-105 transition-all duration-150">
//                   +91 9115998000
//                 </span>
//               </li>
//               <li className="group flex items-center  hover:text-[#38393b] cursor-pointer font-semibold text-[#696a6c]">
//                 <svg
//                   style={{ color: "red" }}
//                   xmlns="http://www.w3.org/2000/svg"
//                   width="16"
//                   height="16"
//                   fill="currentColor"
//                   className="bi bi-envelope group-hover:scale-125 transition-all duration-150"
//                   viewBox="0 0 16 16"
//                 >
//                   <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z" />
//                 </svg>
//                 <span className="ml-2 group-hover:scale-105 transition-all duration-150">
//                   info.retail@ambit.co
//                 </span>
//               </li>
//               <li className="group flex items-center  hover:text-[#38393b] cursor-pointer font-semibold text-[#696a6c]">
//                 <svg
//                   style={{ color: "red" }}
//                   xmlns="http://www.w3.org/2000/svg"
//                   width="16"
//                   height="16"
//                   fill="currentColor"
//                   className="bi bi-geo-alt group-hover:scale-125 transition-all duration-150 "
//                   viewBox="0 0 16 16"
//                 >
//                   <path d="M12.166 8.94c-.524 1.062-1.234 2.12-1.96 3.07A32 32 0 0 1 8 14.58a32 32 0 0 1-2.206-2.57c-.726-.95-1.436-2.008-1.96-3.07C3.304 7.867 3 6.862 3 6a5 5 0 0 1 10 0c0 .862-.305 1.867-.834 2.94M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10" />
//                   <path d="M8 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4m0 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
//                 </svg>
//                 <span className="ml-2 group-hover:scale-105 transition-all duration-150">
//                   Kanakia Wall Street - 5th floor, A <br />
//                   506-510, Andheri-Kurla Road, Andheri <br />
//                   East, Mumbai-400093
//                 </span>
//               </li>
//             </ul>

//             <hr className="my-2 border-t border-gray-700" />
//           </div>
//         </div>

//         <div className="flex items-center mt-5">
//           <div className="followUs w-[20%] text-right pr-8 text-[#f30402] text-xl font-semibold mt-0">
//             Follow Us
//           </div>
//           <div
//             style={{ display: "flex", justifyContent: "space-evenly" }}
//             className="flex items-center text-sm md:text-lg space-x-2 md:space-x-4 md:text-center md:ml-2"
//           >
//             {/* <a
//               href="https://www.facebook.com/ambitfinvest"
//               target="_blank"
//               className="hover:scale-125"
//               style={{
//                 backgroundColor: "white",
//                 height: "30px",
//                 width: "30px",
//                 borderRadius: "100px",
//                 display: "flex",
//                 justifyContent: "center",
//                 alignItems: "center",
//               }}
//             >
//               <Image alt="Logo"
//                 src={Facebook}

//                 style={{ height: "18px", width: "18px", objectFit: "contain" }}
//               />
//             </a>
//             <a
//               href="https://www.instagram.com/ambitfinvestofficial?igshid=MzRlODBiNWFlZA%3D%3D"
//               target="_blank"
//               className="hover:scale-125"
//               style={{
//                 backgroundColor: "white",
//                 height: "30px",
//                 width: "30px",
//                 borderRadius: "100px",
//                 display: "flex",
//                 justifyContent: "center",
//                 alignItems: "center",
//               }}
//             >
//               <Image  alt="Logo"
//                 src={Instagram}
//                 style={{ height: "20px", width: "20px", objectFit: "contain" }}
//               />
//             </a>
//             <a
//               href="https://www.linkedin.com/company/ambit-private-limited/?originalSubdomain=in"
//               target="_blank"
//               className="hover:scale-125"
//               style={{
//                 backgroundColor: "white",
//                 height: "30px",
//                 width: "30px",
//                 borderRadius: "100px",
//                 display: "flex",
//                 justifyContent: "center",
//                 alignItems: "center",
//               }}
//             >
//               <Image alt="Logo"
//                 src={Linkedin}
//                 style={{ height: "23px", width: "23px", objectFit: "contain" }}
//               />
//             </a> */}
//           </div>

//           <ul className="list-none p-0 m-0 flex justify-start space-x-8 w-[80%]">
//             <li className="text-left hover:text-[#0a0a0a] cursor-pointer font-bold text-[#222324]">
//               <FaFacebookSquare size={30} />
//             </li>
//             <li className="text-left hover:text-[#FFFFFF] cursor-pointer font-bold text-[#eee] bg-[#2E2D2D] p-0 rounded">
//               <FaInstagram size={29} />
//             </li>

//             <li className="text-left  hover:text-[#0a0a0a] cursor-pointer font-bold text-[#222324]">
//               <FaLinkedin size={30} />
//             </li>
//           </ul>
//         </div>
//       </div>

//       {/* mobile view footer */}
//       <div className="flex flex-col items-center sm:hidden">
//         <div>
//           {/* <!-- Logo and Navigation --> */}
//           <div className="flex flex-col items-center">
//             <div className="logo mb-10">
//               <Image  alt="Logo"  src={logo} style={{ width: "200px" }} />
//             </div>
//             <div className="list" style={{ width: "85%", textAlign: "start" }}>
//               <ul className="list-none p-0 m-0 flex flex-col items-center space-y-2">
//                 <li className="text-left">About Us</li>
//                 <li className="text-left">Regulatory Information</li>
//                 <li className="text-left">Teams</li>
//                 <li className="text-left">News & Media</li>
//                 <li className="text-left">Blogs</li>
//                 <li className="text-left">Careers</li>
//               </ul>
//             </div>
//           </div>

//           {/* <!-- Services --> */}
//           <div className="flex flex-col items-center mt-5">
//             <div className="Services text-xl font-semibold text-red-500 mb-5">
//               Services
//             </div>
//             <div className="list" style={{ width: "85%", textAlign: "start" }}>
//               <ul className="list-none p-0 m-0 flex flex-col items-center space-y-2">
//                 <li className="text-left">Vyapar Loan</li>
//                 <li className="text-left">Udyam Loan</li>
//                 <li className="text-left">Parivahan Loan</li>
//               </ul>
//             </div>
//           </div>

//           {/* <!-- Contact Us --> */}
//           <div className="flex flex-col items-center mt-5">
//             <div className="contactUs text-xl font-semibold text-red-500 mb-5">
//               Contact Us
//             </div>
//             <div className="list" style={{ width: "85%", textAlign: "start" }}>
//               <ul className="list-none p-0 m-0 flex flex-col items-center space-y-2">
//                 <li className="flex items-center">
//                   <svg
//                     style={{ color: "red" }}
//                     xmlns="http://www.w3.org/2000/svg"
//                     width="16"
//                     height="16"
//                     fill="currentColor"
//                     className="bi bi-telephone"
//                     viewBox="0 0 16 16"
//                   >
//                     <path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.6 17.6 0 0 0 4.168 6.608 17.6 17.6 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.68.68 0 0 0-.58-.122l-2.19.547a1.75 1.75 0 0 1-1.657-.459L5.482 8.062a1.75 1.75 0 0 1-.46-1.657l.548-2.19a.68.68 0 0 0-.122-.58zM1.884.511a1.745 1.745 0 0 1 2.612.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z" />
//                   </svg>
//                   <span className="ml-2">+91 9115998000</span>
//                 </li>
//                 <li className="flex items-center">
//                   <svg
//                     style={{ color: "red" }}
//                     xmlns="http://www.w3.org/2000/svg"
//                     width="16"
//                     height="16"
//                     fill="currentColor"
//                     className="bi bi-envelope"
//                     viewBox="0 0 16 16"
//                   >
//                     <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z" />
//                   </svg>
//                   <span className="ml-2">info.retail@ambit.co</span>
//                 </li>
//                 <li className="flex items-center">
//                   <svg
//                     style={{ color: "red" }}
//                     xmlns="http://www.w3.org/2000/svg"
//                     width="16"
//                     height="16"
//                     fill="currentColor"
//                     className="bi bi-geo-alt"
//                     viewBox="0 0 16 16"
//                   >
//                     <path d="M12.166 8.94c-.524 1.062-1.234 2.12-1.96 3.07A32 32 0 0 1 8 14.58a32 32 0 0 1-2.206-2.57c-.726-.95-1.436-2.008-1.96-3.07C3.304 7.867 3 6.862 3 6a5 5 0 0 1 10 0c0 .862-.305 1.867-.834 2.94M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10" />
//                     <path d="M8 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4m0 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
//                   </svg>
//                   <span className="ml-2">
//                     kanika wali Street - 5th floor <br />
//                     A 506-510, Andheri-kurla Road, <br />
//                     Andheri East, Mumbai - 400093
//                   </span>
//                 </li>
//               </ul>
//             </div>
//           </div>

//           {/* <!-- Follow Us --> */}
//           <div className="flex flex-col items-center mt-5">
//             <div className="followUs text-xl font-semibold text-red-500 mb-5">
//               Follow Us
//             </div>
//             <ul className="list-none flex flex-row items-center justify-center gap-x-5 ">
//               <li className="text-left">
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   width="16"
//                   height="16"
//                   fill="currentColor]"
//                   className="bi bi-facebook"
//                   viewBox="0 0 16 16"
//                 >
//                   <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951" />
//                 </svg>
//               </li>
//               <li className="text-left">
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   width="16"
//                   height="16"
//                   fill="currentColor"
//                   className="bi bi-instagram"
//                   viewBox="0 0 16 16"
//                 >
//                   <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334" />
//                 </svg>
//               </li>
//               <li className="text-left">
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   width="16"
//                   height="16"
//                   fill="currentColor"
//                   className="bi bi-linkedin"
//                   viewBox="0 0 16 16"
//                 >
//                   <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
//                 </svg>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </div>
//       {/* <!-- Copyright --> */}
//       <div
//         className="bg-[#f30402] text-white p-4 text-center mt-5"
//         style={{ width: "100vw" }}
//       >
//         <p>
//           <b>&copy; Copyright 2024 by AmbitFinvest</b>
//         </p>
//       </div>
//     </div>
//   );
// };
// export default Footer;
