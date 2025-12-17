import Link from "next/link";
import React from "react";

export default function FooterItem({
  title,
  link,
  className = "",
  disableUnderline = false,
}) {
  const navigate = link || "";
  const underlineClasses = disableUnderline
    ? ""
    : "before:absolute before:-bottom-[0px] before:left-0 before:w-[0%] before:h-[2px] before:bg-black before:transition-all before:duration-300 hover:before:w-[100%]";
  return (
    <li className=" w-52">
      <div className="w-fit relative cursor-pointer">
        <Link
          href={navigate}
          className={`${underlineClasses} ${className}`}
        >
          {title}
        </Link>
      </div>
    </li>
  );
}
