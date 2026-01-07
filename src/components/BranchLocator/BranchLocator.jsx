// Import React and useState
import React, { useState, useEffect } from "react";
import { IoMdCall } from "react-icons/io";
import { RiDirectionLine, RiGlobalLine } from "react-icons/ri";
import { FaSearch } from "react-icons/fa";

const BranchLocator = ({ branchAddress }) => {
  const branchWebsiteMap = {
    BELLARY:
      "https://branchfinvest.ambit.co/ambit-finvest-bellary-financial-institutions-devi-nagar-bellary-432961/Home",
    BHIMAVARAM:
      "https://branchfinvest.ambit.co/ambit-finvest-bhimavaram-financial-institutions-bhimavaram-west-godavari-432962/Home",
    BHUVANAGIRI:
      "https://branchfinvest.ambit.co/ambit-finvest-bhuvanagiri-financial-institutions-santosh-nagar-yadadri-bhuvanagiri-432963/Home",
    BADNAWAR:
      "https://branchfinvest.ambit.co/ambit-finvest-badnawar-financial-institutions-badnawar-dhar-432964/Home",
    CHIKKODI:
      "https://branchfinvest.ambit.co/ambit-finvest-chikkodi-financial-institutions-kore-nagar-chikodi-432966/Home",
    BANSWARA:
      "https://branchfinvest.ambit.co/ambit-finvest-banswara-financial-institutions-shyampura-banswara-432967/Home",
    MACHILIPATNAM:
      "https://branchfinvest.ambit.co/ambit-finvest-machilipatnam-financial-institutions-rama-naidu-peta-machilipatnam-432968/Home",
    COIMBATORE:
      "https://branchfinvest.ambit.co/ambit-finvest-coimbatore-financial-institutions-cross-cut-road-coimbatore-432969/Home",
    BATHINDA:
      "https://branchfinvest.ambit.co/ambit-finvest-bathinda-financial-institutions-model-town-bathinda-432970/Home",
    BAYAD:
      "https://branchfinvest.ambit.co/ambit-finvest-bayad-financial-institutions-bayad-aravalli-432972/Home",
    DHAR:
      "https://branchfinvest.ambit.co/ambit-finvest-dhar-financial-institutions-trimurti-nagar-dhar-432973/Home",
    BELAGAVI:
      "https://branchfinvest.ambit.co/ambit-finvest-belagavi-financial-institutions-tilakwadi-belgaum-432974/Home",
    EDAPPADI:
      "https://branchfinvest.ambit.co/ambit-finvest-edappadi-financial-institutions-edappadi-salem-432975/Home",
    BHILWARA:
      "https://branchfinvest.ambit.co/ambit-finvest-bhilwara-financial-institutions-pur-road-bhilwara-432976/Home",
    MANDSAUR:
      "https://branchfinvest.ambit.co/ambit-finvest-mandsaur-financial-institutions-station-road-mandsaur-432977/Home",
    BIDAR:
      "https://branchfinvest.ambit.co/ambit-finvest-bidar-financial-institutions-shiva-nagar-bidar-432978/Home",
    HAVERI:
      "https://branchfinvest.ambit.co/ambit-finvest-haveri-financial-institutions-vidya-nagar-haveri-432979/Home",
    CHANNAPATNA:
      "https://branchfinvest.ambit.co/ambit-finvest-channapatna-financial-institutions-channapatna-ramanagara-432980/Home",
    HISAR:
      "https://branchfinvest.ambit.co/ambit-finvest-hisar-financial-institutions-santro-enclave-hisar-432981/Home",
    CHENNAI:
      "https://branchfinvest.ambit.co/ambit-finvest-chennai-financial-institutions-nelson-manickam-road-chennai-432982/Home",
    KARIMNAGAR:
      "https://branchfinvest.ambit.co/ambit-finvest-karimnagar-financial-institutions-laxmi-nagar-karimnagar-432983/Home",
    HYDERABAD:
      "https://branchfinvest.ambit.co/ambit-finvest-hyderabad-financial-institutions-begumpet-hyderabad-432984/Home",
    DAVANAGERE:
      "https://branchfinvest.ambit.co/ambit-finvest-davanagere-financial-institutions-pb-road-davanagere-432985/Home",
    DHAMNOD:
      "https://branchfinvest.ambit.co/ambit-finvest-dhamnod-financial-institutions-dhamnod-dhar-432986/Home",
    KATHLAL:
      "https://branchfinvest.ambit.co/ambit-finvest-kathlal-financial-institutions-kathlal-kheda-432987/Home",
    KHAMMAM:
      "https://branchfinvest.ambit.co/ambit-finvest-khammam-financial-institutions-mamata-hospital-road-khammam-432988/Home",
    JUNAGADH:
      "https://branchfinvest.ambit.co/ambit-finvest-junagadh-financial-institutions-kalva-chowk-junagadh-432989/Home",
    "MOTERA CIRCLE, MEHSANA":
      "https://branchfinvest.ambit.co/ambit-finvest-motera-circle-mehsana-financial-institutions-motera-circle-mehsana-432990/Home",
    KHARGONE:
      "https://branchfinvest.ambit.co/ambit-finvest-khargone-financial-institutions-sanawad-road-khargone-432991/Home",
    "RAJKOT LIMDA CHOWK":
      "https://branchfinvest.ambit.co/ambit-finvest-rajkot-limda-chowk-financial-institutions-limda-chowk-rajkot-432992/Home",
    PANIPAT:
      "https://branchfinvest.ambit.co/ambit-finvest-panipat-financial-institutions-sector-13-panipat-432993/Home",
    LUDHIANA:
      "https://branchfinvest.ambit.co/ambit-finvest-ludhiana-financial-institutions-feroze-gandhi-market-ludhiana-432994/Home",
    LUNAWADA:
      "https://branchfinvest.ambit.co/ambit-finvest-lunawada-financial-institutions-lunawada-panch-mahals-432996/Home",
    RAJSAMAND:
      "https://branchfinvest.ambit.co/ambit-finvest-rajsamand-financial-institutions-dhoinda-road-rajsamand-432997/Home",
    MADURAI:
      "https://branchfinvest.ambit.co/ambit-finvest-madurai-financial-institutions-fathima-nagar-madurai-432998/Home",
    SANAWAD:
      "https://branchfinvest.ambit.co/ambit-finvest-sanawad-financial-institutions-new-bahety-colony-khargone-432999/Home",
    "MERTA CITY":
      "https://branchfinvest.ambit.co/ambit-finvest-merta-city-financial-institutions-karshi-mandi-road-merta-433000/Home",
    SANGAREDDY:
      "https://branchfinvest.ambit.co/ambit-finvest-sangareddy-financial-institutions-pothireddypally-cross-road-sangareddy-433001/Home",
    MUDHOL:
      "https://branchfinvest.ambit.co/ambit-finvest-mudhol-financial-institutions-mahalingapur-road-mudhol-433002/Home",
    SIDDIPET:
      "https://branchfinvest.ambit.co/ambit-finvest-siddipet-financial-institutions-mythri-vanam-colony-siddipet-433003/Home",
    SINDHANUR:
      "https://branchfinvest.ambit.co/ambit-finvest-sindhanur-financial-institutions-adarsha-colony-raichur-433004/Home",
    NASIK:
      "https://branchfinvest.ambit.co/ambit-finvest-nasik-financial-institutions-tidke-colony-nashik-433005/Home",
    NASHIK:
      "https://branchfinvest.ambit.co/ambit-finvest-nasik-financial-institutions-tidke-colony-nashik-433005/Home",
    PALI:
      "https://branchfinvest.ambit.co/ambit-finvest-pali-financial-institutions-sumerpur-road-pali-433006/Home",
    THENI:
      "https://branchfinvest.ambit.co/ambit-finvest-theni-financial-institutions-nehruji-road-theni-433007/Home",
    POONAMALLEE:
      "https://branchfinvest.ambit.co/ambit-finvest-poonamallee-financial-institutions-poonamallee-chennai-433008/Home",
    "UDAIPUR BACK OFFICE":
      "https://branchfinvest.ambit.co/ambit-finvest-udaipur-back-office-financial-institutions-residency-road-udaipur-433009/Home",
    RAICHUR:
      "https://branchfinvest.ambit.co/ambit-finvest-raichur-financial-institutions-siya-talab-raichur-433010/Home",
    VADALI:
      "https://branchfinvest.ambit.co/ambit-finvest-vadali-financial-institutions-vadali-sabarkantha-433011/Home",
    PRATAPGARH:
      "https://branchfinvest.ambit.co/ambit-finvest-pratapgarh-financial-institutions-mg-road-pratapgarh-433012/Home",
    SALEM:
      "https://branchfinvest.ambit.co/ambit-finvest-salem-financial-institutions-alagapuram-salem-433014/Home",
    SHAHAPUR:
      "https://branchfinvest.ambit.co/ambit-finvest-shahapur-financial-institutions-yadgir-gulbarga-433017/Home",
    SHIMOGA:
      "https://branchfinvest.ambit.co/ambit-finvest-shimoga-financial-institutions-durgigudi-shimoga-433019/Home",
    SHIVAMOGGA:
      "https://branchfinvest.ambit.co/ambit-finvest-shimoga-financial-institutions-durgigudi-shimoga-433019/Home",
    TUMKUR:
      "https://branchfinvest.ambit.co/ambit-finvest-tumkur-financial-institutions-batawadi-tumkur-433020/Home",
    SIKAR:
      "https://branchfinvest.ambit.co/ambit-finvest-sikar-financial-institutions-station-road-sikar-433021/Home",
    SURYAPET:
      "https://branchfinvest.ambit.co/ambit-finvest-suryapet-financial-institutions-mg-road-suryapet-433022/Home",
    TIPTUR:
      "https://branchfinvest.ambit.co/ambit-finvest-tiptur-financial-institutions-bh-road-tiptur-433023/Home",
    ELURU:
      "https://branchfinvest.ambit.co/ambit-finvest-eluru-financial-institutions-singhpur-zirakpur-436549/Home",
    WARANGAL:
      "https://branchfinvest.ambit.co/ambit-finvest-warangal-financial-institutions-rangampet-warangal-436550/Home",
    VISAKHAPATNAM:
      "https://branchfinvest.ambit.co/ambit-finvest-visakhapatnam-financial-institutions-srinagar-visakhapatnam-436551/Home",
    VELLORE:
      "https://branchfinvest.ambit.co/ambit-finvest-vellore-financial-institutions-sankaranpalayam-vellore-436552/Home",
    SRIVILLIPUTHUR:
      "https://branchfinvest.ambit.co/ambit-finvest-srivilliputhur-financial-institutions-srivilliputhur-virudhunagar-436553/Home",
    HOSAKOTE:
      "https://branchfinvest.ambit.co/ambit-finvest-hosakote-financial-institutions-hosakote-bengaluru-436554/Home",
    JODHPUR:
      "https://branchfinvest.ambit.co/ambit-finvest-jodhpur-financial-institutions-pwd-road-jodhpur-436555/Home",
    HUMNABAD:
      "https://branchfinvest.ambit.co/ambit-finvest-humnabad-financial-institutions-humnabad-bidar-436556/Home",
    "K R NAGAR":
      "https://branchfinvest.ambit.co/ambit-finvest-k-r-nagar-financial-institutions-krishnarajanagara-mysore-436557/Home",
    KAITHAL:
      "https://branchfinvest.ambit.co/ambit-finvest-kaithal-financial-institutions-sector-19-huda-kaithal-436558/Home",
    DHARMAPURI:
      "https://branchfinvest.ambit.co/ambit-finvest-dharmapuri-financial-institutions-lakkiampatty-dharmapuri-436559/Home",
    JAIPUR:
      "https://branchfinvest.ambit.co/ambit-finvest-jaipur-financial-institutions-ajmer-road-jaipur-436560/Home",
    CHITRADURGA:
      "https://branchfinvest.ambit.co/ambit-finvest-chitradurga-financial-institutions-basaveshwara-talkies-road-chitradurga-436561/Home",
    AJMER:
      "https://branchfinvest.ambit.co/ambit-finvest-ajmer-financial-institutions-vaishali-nagar-ajmer-436562/Home",
    HIMMATNAGAR:
      "https://branchfinvest.ambit.co/ambit-finvest-himmatnagar-financial-institutions-hadiyol-road-himmatnagar-437168/Home",
    VIJAYAWADA:
      "https://branchfinvest.ambit.co/ambit-finvest-vijayawada-financial-institutions-kalanagar-vijayawada-437173/Home",
    MODASA:
      "https://branchfinvest.ambit.co/ambit-finvest-modasa-financial-institutions-modasa-aravalli-437174/Home",
    NAWALGARH:
      "https://branchfinvest.ambit.co/ambit-finvest-nawalgarh-financial-institutions-ghoomchakkar-jhunjhunu-437176/Home",
    KHEDA:
      "https://branchfinvest.ambit.co/ambit-finvest-kheda-financial-institutions-sokhda-kheda-437177/Home",
    MYSORE:
      "https://branchfinvest.ambit.co/ambit-finvest-mysore-financial-institutions-saraswathipuram-mysore-437178/Home",
    ATHANI:
      "https://branchfinvest.ambit.co/ambit-finvest-athani-financial-institutions-athani-belgaum-440445/Home",
    ELAMPILLAI:
      "https://branchfinvest.ambit.co/ambit-finvest-elampillai-financial-institutions-elampillai-salem-440446/Home",
    HUBLI:
      "https://branchfinvest.ambit.co/ambit-finvest-hubli-financial-institutions-gokul-road-dharward-440447/Home",
    CHANNARAYAPATNA:
      "https://branchfinvest.ambit.co/ambit-finvest-channarayapatna-financial-institutions-channarayapatna-hassan-440448/Home",
    CHIKKABALLAPUR:
      "https://branchfinvest.ambit.co/ambit-finvest-chikkaballapur-financial-institutions-municipal-layout-kolar-442612/Home",
    HOSPET:
      "https://branchfinvest.ambit.co/ambit-finvest-hospet-financial-institutions-ambedkar-circle-hosapete-442613/Home",
    PERIYAKULAM:
      "https://branchfinvest.ambit.co/ambit-finvest-periyakulam-financial-institutions-periyakulam-theni-442615/Home",
    MANSA:
      "https://branchfinvest.ambit.co/ambit-finvest-mansa-financial-institutions-khurd-mansa-442864/Home",
    KOTPUTLI:
      "https://branchfinvest.ambit.co/ambit-finvest-kotputli-financial-institutions-dhada-kotputli-442865/Home",
    SIRSA:
      "https://branchfinvest.ambit.co/ambit-finvest-sirsa-financial-institutions-shamshabad-patti-sirsa-442866/Home",
    KALABURAGI:
      "https://branchfinvest.ambit.co/ambit-finvest-kalaburagi-financial-institutions-gulbarga-kalaburagi-442867/Home",
    GOKAK:
      "https://branchfinvest.ambit.co/ambit-finvest-gokak-financial-institutions-anand-talkies-road-gokak-442868/Home",
    JAMNAGAR:
      "https://branchfinvest.ambit.co/ambit-finvest-jamnagar-financial-institutions-chandragadh-jamnagar-442869/Home",
    BORSAD:
      "https://branchfinvest.ambit.co/ambit-finvest-borsad-financial-institutions-vahera-borsad-442870/Home",
    PETLAD:
      "https://branchfinvest.ambit.co/ambit-finvest-petlad-financial-institutions-petlad-anand-447083/Home",
    INDORE:
      "https://branchfinvest.ambit.co/ambit-finvest-indore-financial-institutions-mg-road-indore-447084/Home",
    JAITARAN:
      "https://branchfinvest.ambit.co/ambit-finvest-jaitaran-financial-institutions-jaitaran-pali-447085/Home",
    KADUR:
      "https://branchfinvest.ambit.co/ambit-finvest-kadur-financial-institutions-kadur-chickmagalur-447086/Home",
    GANGAVATHI:
      "https://branchfinvest.ambit.co/ambit-finvest-gangavathi-financial-institutions-gangavathi-koppal-447087/Home",
    HALOL:
      "https://branchfinvest.ambit.co/ambit-finvest-halol-financial-institutions-godhra-road-halol-458809/Home",
    TIRUNELVELI:
      "https://branchfinvest.ambit.co/ambit-finvest-tirunelveli-financial-institutions-sripuram-tirunelveli-458810/Home",
    JABALPUR:
      "https://branchfinvest.ambit.co/ambit-finvest-jabalpur-financial-institutions-napier-town-jabalpur-458811/Home",
    DEWAS:
      "https://branchfinvest.ambit.co/ambit-finvest-dewas-financial-institutions-jawahar-nagar-dewas-458812/Home",
    VILLUPURAM:
      "https://branchfinvest.ambit.co/ambit-finvest-villupuram-financial-institutions-trichy-road-villupuram-458813/Home",
  };
  // State for dropdown open/close and selected city
  console.log(branchAddress, "branchAddress");
  const [Address, setAddress] = useState(undefined);
  const [cityName, setCityName] = useState(undefined);
  // NEW: State to hold the specific branch address text
  const [fullAddress, setFullAddress] = useState(undefined);
  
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

    // NEW LOGIC: Find the specific address for the selected city and state
    const matchedBranch = branchAddress.find((item) => {
      const isStateMatch = item.state === state;
      const isCityMatch = Array.isArray(item.branch_location)
        ? item.branch_location.includes(city)
        : item.branch_location === city;
      return isStateMatch && isCityMatch;
    });

    if (matchedBranch) {
      setFullAddress(matchedBranch.branch_address);
    } else {
      setFullAddress("");
    }
    // END NEW LOGIC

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
                {/* SWAPPED: Address (City) is now at the top in H2, cityName (State) is below in P */}
                <h2 className="text-base md:text-2xl font-bold">{Address}</h2>
                <p className="text-sm md:text-lg font-medium mt-1">{cityName}</p>
                
                {/* Full Address Display */}
                {fullAddress && (
                  <p className="text-sm md:text-base text-gray-600 mt-2 whitespace-pre-line">
                    {fullAddress}
                  </p>
                )}

                {Address && (
                  <div className="flex items-center gap-6 mt-4">
                    <a
                      aria-label="address"
                      href={`https://www.google.com/maps/place/?q=Ambit Finvest Pvt. Ltd. ${Address}`}
                      target="blank"
                      className="flex justify-center items-center text-[#f30402] text-sm md:text-xl"
                    >
                      Direction <RiDirectionLine className="ml-1" />
                    </a>
                    {branchWebsiteMap[Address?.trim()?.toUpperCase()] && (
                      <a
                        aria-label="branch-website"
                        href={branchWebsiteMap[Address.trim().toUpperCase()]}
                        target="blank"
                        className="flex justify-center items-center text-[#f30402] text-sm md:text-xl"
                      >
                        Branch Website <RiGlobalLine className="ml-1" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BranchLocator;
