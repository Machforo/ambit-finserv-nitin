import Image from "next/image";
import "./index.css";
const AwardCard = ({
  image,
  description = "Future digital leader",
  background,
  descriptions,
}) => {
  return (
    <div
      // data-aos="fade-up"
      // data-aos-duration="700"
      className="overflow-hidden h-[450px] md:h-auto pt-10   px-8 lg:px-0"
    >
      <div
        className={`group relative h-[250px] md:h-[420px] overflow-hidden  backdrop-blur-3xl  bg-gradient-to-t to-[#ffcc34] from-[#722e3e] flex items-center flex-col p-4 rounded-xl hover:rounded-xl transition-all duration-400 `}
      >
        <p className=" font-semibold group-hover:text-[#722e3e] text-center   text-gray-800 ">
          {description}
        </p>
        <p className="text-sm text-center font-medium">{descriptions}</p>
        <div className="relative flex items-center justify-center  w-[300px] md:h-[400px] h-[200px] md:overflow-hidden rounded-lg shadow-lg  ">
          <img
            src={image}
            layout="fill"
            objectFit="cover"
            alt=""
            className="hover:scale-110 transition-all duration-200  ease-in-out h-72 w-72 "
          />
        </div>
      </div>
    </div>
  );
};

export default AwardCard;
