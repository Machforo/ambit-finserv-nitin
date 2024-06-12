"use client";
import React, { useRef } from "react";
import Xarrow from "react-xarrows";
import Card from "./Card";
import { images } from "@/src/assets/images";

const boxStyle = {
  border: "grey solid 2px",
  borderRadius: "10px",
  padding: "5px",
};

function Journey() {
  const box1Ref = useRef(null);
  return (
    <div
      style={{
        backgroundImage: `url('${images.newBG.src}')`,
      }}
      className="bg-no-repeat bg-cover "
    >
      <div className="flex flex-col items-center">
        <div
          className="p-3"
          style={{
            display: "flex",
            justifyContent: "space-evenly",
            marginTop: "20px",
            marginBottom: "20px",
            padding: "20px",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              alignItems: "center",
              width: "18%",
            }}
          >
            <div
              id="end1"
              ref={box1Ref}
              className="bg-[#f30402] p-4 rounded-full text-white text-center w-20 h-20"
            >
              <h1 className="font-semibold mt-2">1997</h1>
            </div>
            <p className="text-center" style={{ width: "60%" }}>
              Ambit RSM is born as a boutique investment bank
            </p>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              alignItems: "center",
              zIndex: "10",
              width: "18%",
            }}
          >
            <div
              ref={box1Ref}
              className="bg-[#f30402]  p-4 rounded-full text-white text-center w-20 h-20"
            >
              <h1 className="font-semibold mt-2">2003</h1>
            </div>

            <p className="text-center" style={{ width: "60%" }}>
              Ambit strengthens its M & A advisory practice.{" "}
            </p>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              alignItems: "center",
              zIndex: "10",
              width: "18%",
            }}
          >
            <div
              ref={box1Ref}
              className="bg-[#f30402] p-4 rounded-full text-white text-center w-20 h-20"
            >
              <h1 className="font-semibold mt-2">2004</h1>
            </div>

            <p className="text-center" style={{ width: "60%" }}>
              Moves to its home Ambit house is a Landmark Building in lower
              parel
            </p>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              alignItems: "center",
              zIndex: "10",
              width: "18%",
            }}
          >
            <div
              ref={box1Ref}
              className="bg-[#f30402]  p-4 rounded-full text-white text-center w-20 h-20"
            >
              <h1 className="font-semibold mt-2">2006</h1>
            </div>
            <p className="text-center" style={{ width: "60%" }}>
              Launches the institutional equities business
            </p>
          </div>

          <div
            id="outerEnd3"
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              alignItems: "center",
              zIndex: "10",
              width: "20%",
            }}
          >
            <div
              id="end3"
              ref={box1Ref}
              className="bg-[#f30402]  p-4 rounded-full text-white text-center w-20 h-20"
            >
              <h1 className="font-semibold mt-2">2007</h1>
            </div>
            <p
              className="text-center"
              style={{ width: "40%", marginRight: "5%" }}
            >
              Ambit sells RSM to PwC to focus soley on financial services
            </p>
          </div>

          <Xarrow
            start="end1" //can be react ref
            end="end3" //or an id
            color="black"
            headSize={0}
          />
        </div>

        <Xarrow
          start="end25" //can be react ref
          end="end3" //or an id
          color="black"
          headSize={0}
          path="grid"
          startAnchor={"right"}
          endAnchor={"right"}
        />

        <div
          className=""
          style={{
            display: "flex",
            padding: "20px",
            width: "100%",
            marginLeft: "-10px",
            justifyContent: "space-evenly",
            marginTop: "20px",
            marginBottom: "20px",
          }}
        >
          <div
            id="outerEnd21"
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              alignItems: "center",
              width: "15%",
            }}
          >
            <div
              id="end21"
              ref={box1Ref}
              className="bg-[#f30402]  p-4 rounded-full text-white text-center w-20 h-20"
            >
              <h1 className="font-semibold mt-2">2015</h1>
            </div>

            <p
              className="text-center"
              style={{ width: "40%", marginLeft: "20px" }}
            >
              Ambit launches it maiden PMS offering. Ambit good & clean
            </p>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              alignItems: "center",
              zIndex: "10",
              width: "15%",
            }}
          >
            <div
              ref={box1Ref}
              className="bg-[#f30402]  p-4 rounded-full text-white text-center w-20 h-20"
            >
              <h1 className="font-semibold mt-2">2014</h1>
            </div>

            <p className="text-center" style={{ width: "60%" }}>
              Ambit goes global: setup offices in London Newyork,
              <br />
              Singapore
            </p>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              alignItems: "center",
              zIndex: "10",
              width: "15%",
            }}
          >
            <div
              ref={box1Ref}
              className="bg-[#f30402]  p-4 rounded-full text-white text-center w-20 h-20"
            >
              <h1 className="font-semibold mt-2">2012</h1>
            </div>

            <p className="text-center" style={{ width: "60%" }}>
              Equity capital market&#39;s practice is launched.
            </p>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              alignItems: "center",
              zIndex: "10",
              width: "15%",
            }}
          >
            <div
              ref={box1Ref}
              className="bg-[#f30402]  p-4 rounded-full text-white text-center w-20 h-20"
            >
              <h1 className="font-semibold mt-2">2010</h1>
            </div>

            <p className="text-center" style={{ width: "60%" }}>
              Ambit brings a strategic partner Qinvest, Qatar&#39;s Largest
              Investment bank
            </p>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              alignItems: "center",
              zIndex: "10",
              width: "15%",
            }}
          >
            <div
              ref={box1Ref}
              className="bg-[#f30402]  p-4 rounded-full text-white text-center w-20 h-20"
            >
              <h1 className="font-semibold mt-2">2009</h1>
            </div>

            <div className=" text-start" style={{}}>
              <p style={{ width: "60%", marginLeft: "20%" }}>
                Launches the private wealth Business
              </p>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              alignItems: "center",
              zIndex: "10",
              width: "15%",
            }}
          >
            <div
              id="end25"
              ref={box1Ref}
              className="bg-[#f30402]  p-4 rounded-full text-white text-center w-20 h-20"
            >
              <h1 className="font-semibold mt-2">2009</h1>
            </div>

            <p className="text-center" style={{ width: "60%" }}>
              Ambit finvest, the non banking financial services arm is set up
            </p>
          </div>

          <Xarrow
            start="end25" //can be react ref
            end="end21" //or an id
            color="black"
            headSize={0}
            path="smooth"
          />
        </div>

        <Xarrow
          start="end21" //can be react ref
          end="end31" //or an id
          color="black"
          headSize={0}
          path="grid"
          startAnchor={"left"}
          endAnchor={"left"}
        />

        <div
          className="p-3"
          style={{
            marginLeft: "-10px",
            display: "flex",
            padding: "20px",
            width: "100%",
            justifyContent: "space-evenly",
            marginTop: "20px",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              alignItems: "center",
              width: "15%",
            }}
          >
            <div
              id="end31"
              ref={box1Ref}
              className="bg-[#f30402] p-4 rounded-full text-white text-center w-20 h-20"
            >
              <h1 className="font-bold mt-2">2017</h1>
            </div>

            <p className="text-center" style={{ width: "60%" }}>
              Ambit finvest forays into structued finance
            </p>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              alignItems: "center",
              zIndex: "10",
              width: "15%",
            }}
          >
            <div
              ref={box1Ref}
              className="bg-[#f30402]  p-4 rounded-full text-white text-center w-20 h-20"
            >
              <h1 className="font-bold mt-2">2018</h1>
            </div>
            <p className="text-center" style={{ width: "60%" }}>
              Ambit finvest forays into SME lending via an inorganic growth
              route
            </p>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              alignItems: "center",
              zIndex: "10",
              width: "15%",
            }}
          >
            <div
              ref={box1Ref}
              className="bg-[#f30402]  p-4 rounded-full text-white text-center w-20 h-20"
            >
              <h1 className="font-bold mt-2">2019</h1>
            </div>

            <p className="text-center" style={{ width: "60%" }}>
              Ambit strengthens its wealth management business, launches Global
              Private Client Platform
            </p>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              alignItems: "center",
              zIndex: "10",
              width: "15%",
            }}
          >
            <div
              ref={box1Ref}
              className="bg-[#f30402]  p-4 rounded-full text-white text-center w-20 h-20"
            >
              <h1 className="font-bold mt-2">2020</h1>
            </div>

            <p className="text-center" style={{ width: "60%" }}>
              Ambit finvest raises equity capital from Adar Poonawala
            </p>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              alignItems: "center",
              zIndex: "10",
              width: "15%",
            }}
          >
            <div
              ref={box1Ref}
              className="bg-[#f30402] p-4 rounded-full text-white text-center w-20 h-20"
            >
              <h1 className="font-bold mt-2">2020</h1>
            </div>

            <p className="text-center" style={{ width: "60%" }}>
              Ambit launches its new identity with &#39;Pragati ka Partner&#39;
            </p>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              alignItems: "center",
              zIndex: "10",
              width: "15%",
            }}
          >
            <div
              id="end35"
              ref={box1Ref}
              className="bg-[#f30402] p-4 rounded-full text-white text-center w-20 h-20"
            >
              <h1 className="font-bold mt-2">2023</h1>
            </div>

            <p className="text-center" style={{ width: "60%" }}>
              In partnership with Daiwa
            </p>
          </div>

          <Xarrow
            start="end35" //can be react ref
            end="end31" //or an id
            color="black"
            headSize={0}
            path="smooth"
          />
        </div>
      </div>
    </div>
  );
}

export default Journey;
