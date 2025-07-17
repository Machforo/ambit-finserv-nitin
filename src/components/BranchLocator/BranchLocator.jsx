// Import React and useState
import React, { useState, useEffect } from "react";
import { IoMdCall } from "react-icons/io";
import { RiDirectionLine } from "react-icons/ri";
import { FaSearch } from "react-icons/fa";

const BranchLocator = ({ branchAddress }) => {
  // State for dropdown open/close and selected city
  console.log(branchAddress, "branchAddress");
  const [Address, setAddress] = useState(undefined);
  const [cityName, setCityName] = useState(undefined);
  const [isOpen, setOpen] = useState({});
  const [selectedCity, setSelectedCity] = useState({});
  const [locationList, setLocationList] = useState();
  const [searchQuery, setSearchQuery] = useState({}); // Add search state for each state

  // Function to handle dropdown click
  const handleDropdownClick = (state) => {
    setOpen((prevState) => ({ [state]: !prevState[state] }));
    // Clear search when opening dropdown
    if (!isOpen[state]) {
      setSearchQuery((prev) => ({ ...prev, [state]: "" }));
    }
  };

  // Function to handle search input change
  const handleSearchChange = (state, value) => {
    setSearchQuery((prev) => ({ ...prev, [state]: value }));
  };

  // Function to get filtered and sorted cities for a state
  const getFilteredCities = (state) => {
    const stateLocations = branchAddress.filter((item) => item.state === state);
    let allCities = [];

    stateLocations.forEach((location) => {
      if (Array.isArray(location.branch_location)) {
        allCities.push(...location.branch_location);
      } else {
        allCities.push(location.branch_location);
      }
    });

    // Remove duplicates and sort alphabetically
    const uniqueCities = [...new Set(allCities)].sort((a, b) => 
      a.toLowerCase().localeCompare(b.toLowerCase())
    );

    // Filter based on search query
    const searchTerm = searchQuery[state] || "";
    if (searchTerm.trim() === "") {
      return uniqueCities;
    }

    return uniqueCities.filter(city => 
      city.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const uniqueStates = Array.from(
    new Set(branchAddress.map((item) => item.state))
  );
  // Function to handle city selection
  const handleCitySelect = (city, state) => {
    setOpen(false);
    setAddress(city);
    setCityName(state);
    const Section = document.getElementById("location");
    if (Section) {
      var headerOffset = 150;
      var elementPosition = Section.getBoundingClientRect().top;
      var offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };
  function countStates(branchAddress) {
    const stateCounts = {};

    // Count occurrences of each state
    branchAddress.forEach((item) => {
      const state = item.state;
      if (stateCounts[state]) {
        stateCounts[state]++;
      } else {
        stateCounts[state] = 1;
      }
    });

    // Convert the stateCounts object to an array of objects
    const locationList = Object.keys(stateCounts).map((state) => {
      return { state: state, count: stateCounts[state] };
    });
    locationList.sort((a, b) => b.count - a.count);
    return locationList;
  }
  useEffect(() => {
    const locationList = countStates(branchAddress);
    setLocationList(locationList);
  }, [branchAddress]);
  // console.log(selectedCity);

  return (
    <div className="relative">
      {/* <div className="absolute border w-44 md:bottom-0 md:right-[30%] md:translate-x-[-50%] right-14 bg-white bottom-6  z-10 shadow-lg px-2 py-2">
        {locationList.map((location, index) => (
          <div
            key={index}
            className="flex justify-between items-center text-black "
          >
            <div>{location.state}</div>
            <div>({location.count})</div>
          </div>
        ))}
      </div> */}

      <div className="max-w-[60%]">
        <h1 className="text-left text-3xl font-medium my-4">Branch Locator</h1>
        <p className="mb-2">
          We are growing and in our endeavour to be closer to you, we are
          extending our branches across the country. Locate your nearest Ambit
          finvest to avail our products and services.
        </p>
        <p className="pb-4">
          Click on the name of the state to get the details of the branches.
        </p>
      </div>
      <hr />
      <hr />
      <hr />
      <div className="flex justify-center item-center gap-8 flex-wrap ">
        <div
          style={{ backgroundColor: "rgb(255,244,220)" }}
          className="xs:p-8 py-8 rounded-lg "
        >
          <div className="">
            <div className="flex  lg:flex-row  gap-10">
              <div className="relative">
                <img
                  src={`/map_new_india.png`}
                  alt="Map logo"
                  className="md:min-w-[740px] md:min-h-[810px] xs:min-w-[540px] xs:min-h-[610px] min-w-[360px] min-h-[410px] max-w-[361px] max-h-[411px]"
                />
                {/* <div className="w-[250px]">
                {branchAddress.map((branch, index) => (
                  <div key={index} className="mt-2">
                    <p>Branch Location: {branch.branch_location}</p>
                    <p>Branch Address: {branch.branch_address}</p>
                    <p>Branch state: {branch.state}</p>
                  </div>
                ))}
              </div> */}
                {uniqueStates.map((state, index) => (
                  <div key={index} className="">
                    <button
                      className={`absolute  flex flex-col justify-center items-center ${
                        state === "Uttar Pradesh"
                          ? "md:top-[220px] md:left-[180px] xs:top-[213px] xs:left-[218px] top-[141px] left-[140px] "
                          : state === "Madhya Pradesh"
                          ? "md:top-[384px] md:left-[207px] xs:top-[284px] xs:left-[157px] top-[184px] left-[88px] "
                          : state === "Haryana"
                          ? "md:top-[205px] md:left-[170px] xs:top-[157px] xs:left-[132px] top-[105px] left-[83px]"
                          : state === "Rajasthan"
                          ? "md:top-[289px] md:left-[120px] xs:top-[209px] xs:left-[70px] top-[134px] left-[56px]"
                          : state === "Delhi"
                          ? "md:top-[247px] md:left-[225px] xs:top-[179px] xs:left-[167px]        top-[124px] left-[111px]"
                          : state === "Gujarat"
                          ? "md:top-[389px] md:left-[63px] xs:top-[289px] xs:left-[41px] top-[179px] left-[35px]"
                          : state === "Maharashtra"
                          ? "md:top-[480px] md:left-[141px] xs:top-[360px] xs:left-[99px] top-[229px] left-[65px]"
                          : state === "Punjab"
                          ? "md:top-[155px] md:left-[190px] xs:top-[114px] xs:left-[130px]            top-[79px] left-[83px]"
                          : state === "Andhra Pradesh"
                          ? "md:top-[588px] md:left-[233px] xs:top-[456px] xs:left-[163px] top-[305px] left-[108px]"
                          : state === "Tamil Nadu"
                          ? "md:top-[726px] md:left-[233px] xs:top-[526px] xs:left-[159px] top-[347px] left-[101px]"
                          : state === "Telangana"
                          ? "md:top-[516px] md:left-[263px] xs:top-[376px] xs:left-[183px] top-[257px] left-[120px]"
                          : state === "Karnataka"
                          ? "md:top-[628px] md:left-[166px] xs:top-[478px] xs:left-[126px] top-[290px] left-[75px]"
                          : "md:top-[389px] md:left-[63px] xs:top-[339px] xs:left-[13px] top-[500px] left-[141px]" // Add more cases for other states
                      }`}
                      onClick={() => handleDropdownClick(state)}
                      id={`options-menu-${state}`}
                      aria-haspopup="true"
                      aria-expanded="true"
                    >
                      <p className=" text-center">
                        {/* <IoMdCall className="text-[#f30402] " /> */}
                        <img
                          src="/maplogo.png"
                          alt="Map Logo"
                          srcset=""
                          className={`xs:w-[25px] w-[16px] h-auto `}
                        />
                      </p>
                      {locationList?.map((item, index) => {
                        if (item.state === state) {
                          return (
                            <h4
                              key={index}
                              className={`${
                                item.state === "Uttar Pradesh" && "ml-20"
                              } ${item.state === "Haryana" && "mr-12"} -mt-1`}
                            >
                              {state}
                            </h4>
                          );
                        }
                        return null;
                      })}
                    </button>
                    {isOpen[state] && (
                      <div
                        className={`absolute ${
                          state === "Uttar Pradesh"
                            ? "md:top-[230px] md:left-[265px] xs:top-[240px] xs:left-[275px] top-[162px] left-[194px]"
                            : state === "Madhya Pradesh"
                            ? "md:top-[417px] md:left-[316px] xs:top-[311px] xs:left-[224px] top-[206px] left-[156px]"
                            : state === "Haryana"
                            ? "md:top-[245px] md:left-[245px] xs:top-[185px] xs:left-[165px] top-[126px] left-[116px]"
                            : state === "Rajasthan"
                            ? "md:top-[326px] md:left-[177px] xs:top-[236px] xs:left-[110px] top-[153px] left-[97px]"
                            : state === "Delhi"
                            ? "md:top-[280px] md:left-[266px] xs:top-[205px] xs:left-[190px] top-[144px] left-[133px]"
                            : state === "Gujarat"
                            ? "md:top-[429px] md:left-[113px] xs:top-[318px] xs:left-[70px] top-[202px] left-[64px]"
                            : state === "Maharashtra"
                            ? "md:top-[516px] md:left-[218px] xs:top-[389px] xs:left-[147px] top-[251px] left-[114px]"
                            : state === "Punjab"
                            ? "md:top-[195px] md:left-[230px] xs:top-[140px] xs:left-[154px] top-[101px] left-[109px] "
                            : state === "Andhra Pradesh"
                            ? "md:top-[618px] md:left-[341px] xs:top-[482px] xs:left-[227px] top-[327px] left-[175px]"
                            : state === "Tamil Nadu"
                            ? "md:top-[761px] md:left-[305px] xs:top-[552px] xs:left-[205px] top-[369px] left-[146px]"
                            : state === "Telangana"
                            ? "md:top-[556px] md:left-[319px] xs:top-[403px] xs:left-[223px] top-[280px] left-[159px]"
                            : state === "Karnataka"
                            ? "md:top-[665px] md:left-[229px] xs:top-[505px] xs:left-[164px] top-[313px] left-[113px]"
                            : "top-[0px] left-[0px]" // Add more cases for other states
                        }  min-w-40 z-[999999] rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5`}
                        role="menu"
                        aria-orientation="vertical"
                        aria-labelledby={`options-menu-${state}`}
                      >
                        {/* Search Box */}
                        <div className="px-3 py-2 border-b border-gray-200">
                          <div className="relative">
                            <FaSearch className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
                            <input
                              type="text"
                              placeholder="Search cities..."
                              value={searchQuery[state] || ""}
                              onChange={(e) => handleSearchChange(state, e.target.value)}
                              className="w-full pl-8 pr-3 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                            />
                          </div>
                        </div>
                        
                        <div className="py-1 h-60 overflow-y-auto" role="none">
                          {getFilteredCities(state).map((city, index) => (
                            <p
                              key={index}
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 cursor-pointer"
                              onClick={() => handleCitySelect(city, state)}
                            >
                              {city}
                            </p>
                          ))}
                          {getFilteredCities(state).length === 0 && (
                            <p className="block px-4 py-2 text-sm text-gray-500 italic">
                              No cities found
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div
                id="location"
                className="md:w-[350px] w-[150px] mt-10 absolute right-0 md:-right-20 top-52 md:top-44   "
              >
                <h2 class="text-base md:text-2xl font-bold">{cityName}</h2>
                {cityName && (
                  <p class="text-sm md:text-lg font-medium mt-1">
                    Ambit Finvest Pvt. Ltd.
                  </p>
                )}

                <p class="text-sm md:text-lg font-medium mt-1">{Address}</p>
                {Address && (
                  <button type="button" className=" mt-4">
                    <a
                      aria-label="address"
                      href={`https://www.google.com/maps/place/?q=Ambit Finvest Pvt. Ltd. ${Address}`}
                      target="blank"
                      className="flex justify-center items-center text-[#f30402] text-sm md:text-xl"
                    >
                      Direction <RiDirectionLine className="ml-1" />
                    </a>
                  </button>
                )}
              </div>
              {/* <div className="absolute -bottom-24 -right-4 md:bottom-0 md:right-0">
                <table className="table-auto border-collapse border border-gray-300">
                  <thead>
                    <tr>
                      <th className="border border-gray-300 md:px-2 py-1">
                        State
                      </th>
                      <th className="border border-gray-300 md:px-2 py-1">
                        No. of Branches
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {locationList?.map((location, index) => (
                      <tr key={index}>
                        <td className="border border-gray-300 md:px-2 ">
                          {location.state}
                        </td>
                        <td className="border border-gray-300 md:px-2 ">
                          {location.count}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BranchLocator;
