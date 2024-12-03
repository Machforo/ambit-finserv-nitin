import Image from "next/image";
import "./index.css";
const AwardCard = ({
  image,
  description = "Future digital leader",
  background,
  descriptions,
}) => {
  function getAltText(imageUrl) {
    switch (true) {
      case imageUrl.includes("1708671900155"):
        return "Award secured by Ambit Finvest for Best NBFC company of the year at BFSI Leadership Award 2022, organised by Krypton.";
      case imageUrl.includes("1708672022939"):
        return "Award secured by Ambit Finvest for LENDING FINANCE COMPANY OF THE YEAR at NBFC & FINTECH EXCELLENCE AWARDS-2022. Presented by expleo and Organized by Quantic";
      case imageUrl.includes("1708672058313"):
        return "Award secured by Ambit Finvest for Outstanding Support to Financial Inclusion at NBFC 100 Leader Excellence-20222, which is held in Mumbai on 24th November 2022. ";
      case imageUrl.includes("1708672077687"):
        return "Award secured by Ambit Finvest for Future Digital Leader at Best Leadership Awards by BFSI.";
      case imageUrl.includes("1708672152276"):
        return "Award secured by Ambit Finvest for Product Innovation-SME Lending by FINNOVATI";
      case imageUrl.includes("1708672207568"):
        return "Award secured by Ambit Finvest for Most effective Cyber Awareness Plan of the Year - Financial Services at CYBER SECURITY EXCELLENCE AWARDS 2022. Organized by Quantic";
      case imageUrl.includes("1708672242981"):
        return "Award secured by Ambit Finvest for MOST INNOVATIVE FINANCE TEAM OF THE YEAR at 4th EDITION CFO Vision & Innovation Summit & Awards 2022. Conceptualised and Curated by transformancek.";
      case imageUrl.includes("1708672287754"):
        return "Award secured by Ambit Finvest for HR EXCELLENCE IN EMPLOYEE WELLBEING at CHRO VISION & INNOVATION Summit & Awards 2022. Conceptualised and Curated by transformancek.";
      case imageUrl.includes("1708672321874"):
        return "Award secured by Ambit Finvest for HR EXCELLENCE IN CRISIS MANAGEMENT at CHRO VISION & INNOVATION Summit & Awards 2022. Conceptualised and Curated by transformancek.";
      case imageUrl.includes("1708672351991"):
        return "Award secured by Ambit Finvest for Best Collection Initiative In Operations Group.";
      case imageUrl.includes("1671690089526"):
        return "Award secured by Ambit Finvest for Best Fraud Control Initiative In Operations Group.";
      case imageUrl.includes("1711633948077"):
        return "Ambit receiving the CIMSME Excellence Award 2022 for outstanding business loans without collateral";
      default:
        return "Award Image";
    }
  }
  let alt = "";
  alt = getAltText(image);
  return (
    <div
      // data-aos="fade-up"
      // data-aos-duration="700"
      className="overflow-hidden h-[450px] md:h-auto pt-10   px-8 lg:px-0"
    >
      <div
        className={`group relative h-[300px] md:h-[420px] overflow-hidden  backdrop-blur-3xl  bg-gradient-to-t to-[#ffcc34] from-[#722e3e] flex items-center flex-col p-4 rounded-xl hover:rounded-xl transition-all duration-400 `}
      >
        <p className=" font-semibold group-hover:text-[#722e3e] text-center   text-gray-800 ">
          {description}
        </p>
        <p className="text-sm text-center font-medium">{descriptions}</p>
        <div className="relative flex items-center justify-center  w-[300px] md:h-[400px] h-[260px] md:overflow-hidden rounded-lg shadow-lg  ">
          <Image
            src={image}
            layout="fill"
            objectFit="cover"
            alt={alt}
            className="hover:scale-110 transition-all duration-200  ease-in-out h-72 w-72 "
          />
        </div>
      </div>
    </div>
  );
};

export default AwardCard;
