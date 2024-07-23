"use client";
import LeaderShip from "@/src/components/leadership";
import { useState } from "react";
import banner1 from "@/src/assets/images/aboutUs.png";
import banner3 from "@/src/assets/images/banner/H3.png";
import banner2 from "@/src/assets/images/banner/h2.png";
import second from "../../../assets/images/team/Iyer_sme_250_250_crop.png";
import third from "../../../assets/images/team/Kaushik Khanna_250_250px.jpg";
import sixth from "../../../assets/images/team/Manas_sme_250_250_crop.jpg";
import seventh from "../../../assets/images/team/Naina_sme_250_250_crop.png";
import eighth from "../../../assets/images/team/Prateek_Garg_sme_250_250_crop.png";
import ninth from "../../../assets/images/team/Premankur_sme_250_250_crop.png";
import tenth from "../../../assets/images/team/Sameer_sme_250_250_crop.jpg";
import fifteenth from "../../../assets/images/team/Smitesh_sme_250_250_crop.jpg";
import seventeenth from "../../../assets/images/team/Vikram_Manwani_sme_250_250_crop.jpg";
import first from "../../../assets/images/team/ameet_parikh_bod_250_250_crop.jpg";
import eleventh from "../../../assets/images/team/sanjay_agarwal_mgt_250_250_crop.jpg";
import twelfth from "../../../assets/images/team/sanjay_dhoka_mgt_250_250_crop.jpg";
import thirteenth from "../../../assets/images/team/sanjay_sakhuja_mgt_250_250_crop.jpg";
import fourteenth from "../../../assets/images/team/shalini_kamath_250_250_crop.png";
import sixteenth from "../../../assets/images/team/sunil_gulati_adv_250_250_crop.jpg";
import eighteenth from "../../../assets/images/team/vikrant_narang_mgt_250_250_crop.jpg";
import BackToTop from "../../../components/BackToTop";
import HeroSection from "../../../components/heroSection";
import NewsLetter from "../../../components/newsLetter";
import logo1 from "../../../assets/images/quick.png";
import logo2 from "../../../assets/images/experts.png";
import logo3 from "../../../assets/images/partner.png";

const Teams = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [data, setData] = useState({});
  const [selected, setSelected] = useState("director");
  const advisor = [
    { name: "Iyer", post: "", src: second },
    { name: "Kaushik Khanna", post: "", src: third },
    { name: "Manas", post: "", src: sixth },
    { name: "Naina", post: "", src: seventh },
    { name: "Prateek Garg", post: "", src: eighth },
    { name: "Premankur", post: "", src: ninth },
    { name: "Sameer", post: "", src: tenth },

    { name: "Smitesh", post: "", src: fifteenth },
    { name: "Sunil Gulati", post: "Senior Advisor", src: sixteenth },
    { name: "Vikram Manwani", post: "", src: seventeenth },
  ];
  const director = [
    { name: "Sanjay Agarwal", post: "CEO, Ambit Finvest", src: eleventh },
    // { name: "Sanjay Dhoka", post: "COO & CFO", src: twelfth },
    { name: "Shalini Kamath", post: "Independent Director", src: fourteenth },
    { name: "Ameet Parikh", post: "Independent Director", src: first },
    {
      name: "Vikrant Narang",
      post: "Deputy CEO",
      src: eighteenth,
    },
    // { name: "Kentaro Konishi", post: "Non-Executive Director", src: fourth },
  ];
  const executive = [
    {
      name: "Sanjay Sakhuja",
      post: "Executive Chairman",
      src: thirteenth,
    },
  ];
  const customStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%, -50%)",
      padding: 0,
      width: "550px",
    },
  };
  function ModalData(data) {
    setData(data);
    setOpenModal(true);
  }
  function closeModal() {
    setOpenModal(false);
  }

  const sliderImages = [
    {
      image: banner1,
      alt: "Smiling man in a suit working on a laptop in a modern office setting, indicates Ambit Finvest office which provide business loan without collateral, Secured loans for business, second hand commercial vehicle finance, commercial vehicle loan and many more.",
      heading1: "About Ambit Finvest",
      text1: "Quick Solutions",
      text2: "Experts",
      text3: "Trusted",
    },
    // {
    //   image: banner2,
    //   heading1: "About Us",
    //   heading2: "",
    // },
  ];

  return (
    <div>
      {/* */}
      <BackToTop />
      <HeroSection
        logo1={logo1}
        logo2={logo2}
        logo3={logo3}
        sliderImages={sliderImages}
        buttonVisible={false}
      />
      <LeaderShip />
      {/* <div className="flex  mt-10 justify-center items-center space-x-28 text-lg font-semibold ">
        <Button
          onClick={() => setSelected("director")}
          title="BOARD OF DIRECTORS"
          containerStyle={{ color: "#434343" }}
          classNames={`${
            selected == "director" &&
            "bg-gradient-to-r to-[#f68c28] from-[#722e3e] !text-white"
          } !rounded-full text-black  bg-gray-300 !w-48 flex justify-center !text-sm !px-0
              
            `}
        />
        <Button
          onClick={() => setSelected("executive")}
          title="EXECUTIVE COMMITTEE"
          containerStyle={{ color: "#434343" }}
          classNames={`${
            selected == "executive" &&
            "bg-gradient-to-r to-[#f68c28] from-[#722e3e] !text-white"
          } !rounded-full text-black  bg-gray-300 !w-48 flex justify-center !text-sm !px-0
              
            `}
        />
        <Button
          onClick={() => setSelected("advisors")}
          title="ADVISORS"
          containerStyle={{ color: "#434343" }}
          classNames={`${
            selected == "advisors" &&
            "bg-gradient-to-r to-[#f68c28] from-[#722e3e] !text-white"
          } !rounded-full text-black  bg-gray-300 !w-48 flex justify-center !text-sm !px-0
              
            `}
        />
      </div>
      <div className="max-w-7xl justify-center items-center flex flex-wrap mx-auto gap-16 mt-16 mb-10">
        {selected == "director" &&
          director?.map((member,index) => (
            <div key={index} onClick={() => ModalData(member)} className="relative">
              <img
                className="h-80 grayscale w-80  rounded-xl"
                src={member.src.src}
              />
              <div className="absolute shadow-md -bottom-6 left-6 bg-white w-64 h-20 rounded-2xl flex flex-col items-center justify-center ">
                <div className="text-2xl capitalize font-bold">
                  {member.name}
                </div>
                <div className="text-xl text-center font-medium text-gray-500">
                  {member.post}
                </div>
              </div>
            </div>
          ))}
        {selected == "executive" &&
          executive?.map((member,index) => (
            <div key={index} onClick={() => ModalData(member)} className="relative">
              <img
                className="h-80 grayscale w-80  rounded-xl"
                src={member.src.src}
              />
              <div className="absolute shadow-md -bottom-6 left-6 bg-white w-64 h-20 rounded-2xl flex flex-col items-center justify-center ">
                <div className="text-2xl capitalize font-bold">
                  {member.name}
                </div>
                <div className="text-xl text-center font-medium text-gray-500">
                  {member.post}
                </div>
              </div>
            </div>
          ))}
        {selected == "advisors" &&
          advisor?.map((member,index) => (
            <div key={index} onClick={() => ModalData(member)} className="relative">
              <img
                className="h-80 grayscale w-80  rounded-xl"
                src={member.src.src}
              />
              <div className="absolute shadow-md -bottom-6 left-6 bg-white w-64 h-20 rounded-2xl flex flex-col items-center justify-center ">
                <div className="text-2xl capitalize font-bold">
                  {member.name}
                </div>
                <div className="text-xl text-center font-medium text-gray-500">
                  {member.post}
                </div>
              </div>
            </div>
          ))}
      </div>
      <Modal
        isOpen={isOpenModal}
        onRequestClose={closeModal}
        style={customStyles}
      >
        <button
          className="absolute top-1 right-0 w-[30px] h-[30px]"
          style={{ color: "black" }}
          onClick={closeModal}
        >
          <RxCross2 size={24} />
        </button>
        <div className="flex h-full w-full space-x-4 py-2 px-3">
          <div className="h-full">
            <img src={data.src} className="h-28 w-28 rounded-full" />
          </div>
          <div className="h-full w-[70%]">
            <div className="font-semibold text-lg underline ">{data.name}</div>
            <div className="text-sm">--{data.post}</div>
            <div>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Officiis
              corporis harum dolorum laborum perspiciatis nobis aut rerum
              repudiandae ut iusto. Aspernatur recusandae magnam commodi Lorem
              ipsum dolor sit amet consectetur, adipisicing elit. Officiis
              corporis harum dolorum laborum perspiciatis nobis aut rerum
              repudiandae ut iusto. Aspernatur recusandae magnam commodi
            </div>
          </div>
        </div>
      </Modal> */}
      <NewsLetter />
    </div>
  );
};
export default Teams;
