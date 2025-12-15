"use client";
import udayam from "@/src/assets/images/OfferIcons/Offers/udyamu.png";
import parivahans from "@/src/assets/images/OfferIcons/Offers/privhn-loan1.png";
import paricom from "@/src/assets/images/ucl.png";
import nbfcb from "@/src/assets/images/nl.png";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BsCalculatorFill } from "react-icons/bs";
import { IoCallOutline } from "react-icons/io5";
import { LiaUserCheckSolid } from "react-icons/lia";
import { RxCross2 } from "react-icons/rx";
import Modal from "react-modal";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import third from "../../assets/images/heroIcons/attRates.png";
import second from "../../assets/images/heroIcons/minimum.png";
import First from "../../assets/images/heroIcons/quickk.png";
import Button from "../button";
import Link from "next/link";
function HeroSection({
  sliderImages = [],
  visible = true,
  nbfc = true,
  link = "/apply",
  buttonVisible = true,
  parivahan = false,
  logo1,
  logo2,
  logo3,
  showButtonForEmi = false,
  onNewClick,
  ShowApplyNow = false,
}) {
  const [call, setCall] = useState(false);
  const [eligibility, setEligibility] = useState(false);
  const [contact, setContact] = useState(false);
  const router = useRouter();
  const [isOpenModal, setOpenModal] = useState(false);
  const customStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%, -50%)",
      padding: 0,
      width: "500px",
      height: "300px",
      zIndex: 50,
    },
    overlay: {
      zIndex: 50,
    },
  };
  const onClickSubmit = (item) => {
    console.log('onClickSubmit called with item:', item);
    console.log('item.module:', item?.module);
    console.log('item.link:', item?.link);
    console.log('default link:', link);
    
    // Check for module first, then link, then default
    const redirectUrl = item?.module || item?.link || link;
    
    if (redirectUrl) {
      console.log('Redirecting to:', redirectUrl);
      
      // If it's an external URL (starts with http/https), open in new tab
      if (redirectUrl.startsWith('http://') || redirectUrl.startsWith('https://')) {
        window.open(redirectUrl, '_blank');
      } else {
        // If it's a relative path, use router.push
        router.push(redirectUrl);
      }
    }
  };

  return (
    <div className="overflow-y-visible relative md:pt-[115px] pt-[100px]">
      <Swiper
        autoplay={{
          delay: 10000,
          disableOnInteraction: true,
        }}
        loop={true}
        pagination={{
          clickable: true,
          renderBullet: function (index, className) {
            return `<span className="${className}   " style="background-color: #FFFFFF "></span>`;
          },
        }}
        modules={[Pagination, Autoplay]}
        slidesPerView={1}
        className="w-screen overflow-hidden"
      >
        {sliderImages?.map((item, index) => (
          <SwiperSlide key={index}>
            <div
              onClick={() => item?.link && onClickSubmit(item)}
              className={`pt-20 sm:pb-10 pb-4  ${
                visible && "h-48 md:h-96"
              }   w-screen flex items-center relative overflow-hidden after:bg-black after:opacity-30 ${
                !visible && "md:h-96 h-48"
              } ${item?.link ? 'cursor-pointer' : ''}`}
            >
              <div className="absolute top-0 left-0 w-full">
                <img
                  className={` w-screen object-center  ${
                    !visible && "md:h-96 h-48"
                  } ${visible && "h-48 md:h-96"} `}
                  src={item?.image?.src}
                  alt={item.alt || "Image"}
                  title={item.title || ""}
                />
              </div>
              {item?.showKeys !== false && (
                <div className={`z-[1] -mt-[47px] sm:-mt-14 md:-mt-10 ml-8 md:ml-16 ${item.textColor === 'black' ? 'text-black' : 'text-white'}`}>
                  {nbfc && !item.showOnlyHeading1 && (
                    <div className="flex items-center mt-4">
                      <img
                        style={{ filter: item.textColor === 'black' ? "invert(0%)" : "invert(100%)" }}
                        src={nbfcb.src}
                        className="h-6 w-6 md:w-8 md:h-8"
                      />
                      <p className="ml-2 font-normal  text-base sm:text-xl">
                        {item.heading2 === ""
                          ? ""
                          : "Ambit Finvest is an RBI registered NBFC"}
                      </p>
                    </div>
                  )}

                  <h1 className="sm:font-bold font-medium text-lg md:text-2xl lg:text-3xl xl:text-5xl mt-1 sm:mt-4 mb-1 sm:mb-8">
                    {item.showOnlyHeading1 ? (
                      <span dangerouslySetInnerHTML={{ __html: item.heading1 }} />
                    ) : (
                      <>
                        {item.heading1} <br /> 
                        {item.heading2 && <>{item.heading2} <br/></>}
                        {item?.heading3}
                      </>
                    )}
                  </h1>
                  {visible && !item.showOnlyHeading1 && (
                    <div>
                      <div className="hidden md:flex lg:flex-row flex-col lg:items-center gap-4">
                        <div className="flex items-center gap-2">
                          <div className="border  w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full hover:scale-105 hover:bg-[#722e3e] hover:border-[#FFD700] cursor-pointer flex justify-center items-center">
                            <Image
                              alt="Quick loan processing for commercial vehicles"
                              title="Quick Processing for Commercial Vehicle Loans"
                              src={logo1 ? logo1 : First}
                              height={28}
                              width={28}
                              className="object-cover"
                            />
                          </div>
                          <span className=" font-medium text-md">
                            {item?.text1 || "Quick"}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="border w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full hover:scale-105 hover:bg-[#722e3e] hover:border-[#FFD700] cursor-pointer flex justify-center items-center">
                            <Image
                              alt="Logo"
                              src={logo2 ? logo2 : second}
                              height={28}
                              width={28}
                              className="object-cover "
                            />
                          </div>

                          <span className=" font-medium text-md">
                            {item?.text2 || "Easy"}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="border  w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full hover:scale-105 hover:bg-[#722e3e] hover:border-[#FFD700] cursor-pointer flex justify-center items-center">
                            <Image
                              src={logo3 ? logo3 : third}
                              height={45}
                              width={45}
                              className="object-cover  "
                              alt="Interest rates icon for commercial vehicle loans"
                              title="Competitive Interest Rates for Commercial Vehicle Loans"
                            />
                          </div>
                          <span className=" font-medium text-md">
                            {item?.text3 || "Affordable"}
                          </span>
                        </div>
                      </div>
                      {buttonVisible && !parivahan && (
                        <Button
                          onClick={() => onClickSubmit(item)}
                          classNames="hover:scale-110 scale-110 !px-6 !py-2  md:scale-100 md:hover:scale-105 mt-4 sm:mt-[1.5rem] "
                        />
                      )}
                      {parivahan && (
                        <Button
                          onClick={() => setOpenModal((prev) => !prev)}
                          classNames="hover:scale-110 scale-110 !px-6 !py-2  md:scale-100 md:hover:scale-105 mt-4 sm:mt-[1.5rem] "
                        />
                      )}
                    </div>
                  )}
                  {showButtonForEmi && !item.showOnlyHeading1 && (
                    <Button
                      title="Pay EMI"
                      onClick={() => onClickSubmit(item)}
                      classNames="hover:scale-110 scale-110 !px-6 !py-2  md:scale-100 md:hover:scale-105 mt-4 sm:mt-[1.5rem] "
                    />
                  )}
                  {ShowApplyNow && !item.showOnlyHeading1 && (
                    <Button
                      title="Apply Now"
                      onClick={onNewClick}
                      classNames="bg-[#fff] !text-[#f30402] rounded-md cursor-pointer mt-16"
                    />
                  )}
                  {item.button && item.showOnlyHeading1 && (
                    <Button
                      title={item.button}
                      onClick={() => onClickSubmit(item)}
                      classNames={`hover:scale-110 scale-110 !px-6 !py-2 md:scale-100 md:hover:scale-105 mt-4 sm:mt-[1.5rem] ${
                        item.textColor === 'black' 
                          ? 'bg-[#722e3e] !text-white border-[#722e3e]' 
                          : 'bg-white !text-[#722e3e] border-white'
                      }`}
                    />
                  )}
                </div>
              )}
            </div>
          </SwiperSlide>
        ))}
        <Modal
          isOpen={isOpenModal}
          onRequestClose={() => setOpenModal(false)}
          style={customStyles}
        >
          <button
            className=" absolute top-1 right-0 w-[30px] h-[30px]"
            style={{ color: "black" }}
            onClick={() => setOpenModal(false)}
          >
            <RxCross2 size={24} />
          </button>
          <div className="z-20 flex justify-center items-center space-x-16 w-full h-full">
            <Link
              href="/apply/parivahan/used-commercial-vehicle-loan"
              className="h-36 w-40 hover:scale-110 duration-300 hover:rounded-none cursor-pointer flex flex-col justify-center items-center bg-gradient-to-r to-[#f68c28] from-[#722e3e] !text-white rounded-md"
            >
              <img src={paricom.src} className="h-16 w-16 " />
              <div className="text-center">Used Commercial Vehicle Loan</div>
            </Link>
            <Link
              href="/apply/parivahan/used-car-loan"
              className="h-36 w-40 hover:scale-110 duration-300 hover:rounded-none cursor-pointer flex flex-col justify-center items-center bg-gradient-to-r to-[#f68c28] from-[#722e3e] !text-white rounded-md"
            >
              <img
                src={parivahans.src}
                style={{ filter: "invert(100%)" }}
                className="h-16 w-16 "
              />
              <div className="text-center">Used Car Loan</div>
            </Link>
          </div>
        </Modal>
      </Swiper>

      <div className="hidden fixed top-[50%] -translate-y-[30%] right-1 z-[2] lg:flex lg:flex-col items-end gap-y-3 text-black">
        <div
          className={`flex  h-10 items-center justify-between gap-1 cursor-pointer ${
            call && " "
          } `}
        >
          <div
            className={`relative -right-[50px] text-md font-bold  pr-6     pl-3 ${
              call
                ? "-translate-x-[40px] duration-700 bg-white w-56 h-[40px] bg-opacity-70 rounded-xl "
                : ""
            }`}
          >
            <div
              className={`${!call && "hidden"} flex flex-col justify-center   `}
            >
              <div className="text-sm">Loan Enquiry</div>
              <div className="h-[1px] bg-black w-48"></div>
              <div className="text-sm">+919015790157</div>
            </div>
          </div>
          <div
            onMouseEnter={() => setCall(true)}
            onMouseLeave={() => setCall(false)}
            className="border-[1px] border-red-500 bg-white rounded-xl z-10  px-2 py-2 "
          >
            <IoCallOutline
              color="red"
              size={25}
              onClick={() => {
                window.location.href = "tel:+919015790157";
              }}
            />
          </div>
        </div>
        <div
          className={`flex  h-10 items-center justify-between gap-1 cursor-pointer ${
            eligibility && ""
          } `}
        >
          <div
            className={`relative -right-[50px] text-md font-bold py-1 flex items-center    pl-3 ${
              eligibility
                ? "-translate-x-[40px] duration-700 h-[40px] w-56 bg-white bg-opacity-70 rounded-xl "
                : ""
            }`}
          >
            <div className={`${!eligibility && "hidden"}  text-sm `}>
              Check Your Loan Eligibility
            </div>
          </div>
          <div
            onMouseEnter={() => setEligibility(true)}
            onMouseLeave={() => setEligibility(false)}
            className="border-[1px] border-red-500 bg-white rounded-xl z-10  px-2 py-2 "
          >
            <BsCalculatorFill
              color="red"
              size={25}
              onClick={() => {
                router.push("/eligibility-calculator-form").then(() => {
                  const headerOffset = 220;
                  const section = document.getElementById("loancalculator");
                  if (section) {
                    const elementPosition = section.getBoundingClientRect().top;
                    const offsetPosition =
                      elementPosition + window.pageYOffset - headerOffset;
                    window.scrollTo({
                      top: offsetPosition,
                      behavior: "smooth",
                    });
                  }
                });
              }}
            />
          </div>
        </div>
        <div
          className={`flex  h-10 items-center justify-between gap-1 cursor-pointer ${
            contact && " "
          } `}
        >
          <div
            className={`relative -right-[50px] text-md font-bold py-1 flex  items-center    pl-3 ${
              contact
                ? "-translate-x-[40px] duration-700 h-[40px] w-56 bg-white bg-opacity-70 rounded-xl "
                : ""
            }`}
          >
            <div className={`${!contact && "hidden"} flex flex-col  `}>
              <div className="flex items-center text-sm ">Customer Service</div>
              <div className="h-[1px] bg-black w-40"></div>
              <div className="text-sm">02263108701</div>
            </div>
          </div>
          <div
            onMouseEnter={() => setContact(true)}
            onMouseLeave={() => setContact(false)}
            className="border-[1px] border-red-500 bg-white rounded-xl z-10  px-2 py-2 "
          >
            <LiaUserCheckSolid
              color="red"
              size={25}
              onClick={() => {
                window.location.href = "tel:02263108701";
              }}
            />
          </div>
        </div>
      </div>

      <div className="hidden fixed top-[50%] right-1 z-[2]  items-end gap-y-1 text-black">
        <div className="flex hover:-translate-x-[200px] duration-700 cursor-pointer w-60 h-10 relative -right-[200px] group hover:bg-slate-400 hover:bg-opacity-30 hover:rounded-xl items-center justify-between gap-1">
          <div className="hidden group-hover:inline text-md font-bold   pl-1">
          02263108701
          </div>
          <div className="border-[1px] border-red-500 bg-white rounded-xl  px-2 py-2 ">
            <IoCallOutline color="red" size={20} />
          </div>
        </div>
        <div className="flex hover:-translate-x-[200px] duration-700 cursor-pointer w-60 h-10 relative -right-[200px] group hover:bg-slate-400 hover:bg-opacity-30 hover:rounded-xl items-center justify-between">
          <div className="hidden group-hover:inline text-md font-bold  pl-1">
            Check Eligibility
          </div>
          <div className="border-[1px] border-red-500 bg-white rounded-xl px-2 py-2 ">
            <BsCalculatorFill color="red" size={20} />
          </div>
        </div>
        <div className="flex hover:-translate-x-[200px] duration-700 cursor-pointer w-60 h-10 relative -right-[200px] group hover:bg-slate-400 hover:bg-opacity-30 hover:rounded-xl items-center justify-between">
          <div className="hidden group-hover:inline text-md font-bold   pl-1">
          customercare@ambit.co
          </div>
          <div className="border-[1px] border-red-500 bg-white rounded-xl px-2 py-2 ">
            <LiaUserCheckSolid color="red" size={20} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
