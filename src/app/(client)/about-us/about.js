"use client";
import HeroSection from "@/src/components/heroSection";
import LoanSection from "@/src/components/loanComponentCategory";
import Values from "@/src/components/values";
import Vision from "@/src/components/vision";
import React, { useState } from "react";
import NewsLetter from "@/src/components/newsLetter";
import LeaderShip from "@/src/components/leadership";
import banner1 from "../../../assets/images/aboutUs.png";
import logo1 from "../../../assets/images/quick.png";
import logo2 from "../../../assets/images/experts.png";
import logo3 from "../../../assets/images/partner.png";

const VisionPage = () => {
  const [selected, setSelected] = useState("");
  const sliderImages = [
    {
      image: banner1,
      heading1: "About Ambit Finvest",
      alt: "Smiling man in a suit working on a laptop in a modern office setting, indicates Ambit Finvest office which provide business loan without collateral, Secured loans for business, second hand commercial vehicle finance, commercial vehicle loan and many more.",
      text1: "Quick Solutions",
      text2: "Experts",
      text3: "Trusted",
    },
  ];
  const bg2 = "/OfferingsBg.jpeg";

  return (
    <main>
      <HeroSection
        logo1={logo1}
        logo2={logo2}
        logo3={logo3}
        sliderImages={sliderImages}
        buttonVisible={false}
      />

      <div className="bg-no-repeat bg-cover">
        <div
          style={{
            backgroundImage: `url(${bg2})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
          className="pb-12"
        >
          <LoanSection
            items={[
              {
                title: "Overview",
                classes: "!hidden !md:inline-flex",
                onClick: () => {
                  setSelected("Overview");
                  const Section = document.getElementById("overview");
                  if (Section) {
                    var headerOffset = 240;
                    var elementPosition = Section.getBoundingClientRect().top;
                    var offsetPosition =
                      elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                      top: offsetPosition,
                      behavior: "smooth",
                    });
                  }
                },
              },
              {
                title: "Vision",
                onClick: () => {
                  setSelected("Vision");
                  const Section = document.getElementById("vision");
                  if (Section) {
                    var headerOffset = 230;
                    var elementPosition = Section.getBoundingClientRect().top;
                    var offsetPosition =
                      elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                      top: offsetPosition,
                      behavior: "smooth",
                    });
                  }
                },
              },
              // {
              //   title: "Mission",
              //   onClick: () => {
              //     setSelected("Mission");
              //     const Section = document.getElementById("vision");
              //     if (Section) {
              //       Section.scrollIntoView({ behavior: "smooth" });
              //     }
              //   },
              // },
              {
                title: "Values",
                onClick: () => {
                  setSelected("Values");
                  const Section = document.getElementById("values");
                  if (Section) {
                    var headerOffset = 240;
                    var elementPosition = Section.getBoundingClientRect().top;
                    var offsetPosition =
                      elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                      top: offsetPosition,
                      behavior: "smooth",
                    });
                  }
                },
              },
              {
                title: "Leadership",
                onClick: () => {
                  setSelected("LeaderShip");
                  const Section = document.getElementById("leadership");
                  if (Section) {
                    var headerOffset = 150;
                    var elementPosition = Section.getBoundingClientRect().top;
                    var offsetPosition =
                      elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                      top: offsetPosition,
                      behavior: "smooth",
                    });
                  }
                },
              },
            ]}
            selected={selected}
          />
          <div
            // data-aos="fade-up"
            // data-aos-duration="700"
            id="overview"
            className="content text-justify mx-auto mt-10 px-6 rounded-3xl py-6 max-w-lg md:max-w-6xl text-black border border-[#f30402]  text-xl mb-6 "
          >
            At Ambit Finvest, we focus on providing our clients with hassle-free
            and quick loans, taking a holistic view of their needs and
            challenges. As a dedicated NBFC, we pride ourselves on offering
            tailored loan solutions paired with excellent customer service.
            Inspired by the abacus, our solutions offer valuable insights that
            benefit all our stakeholders. Our business acumen allows us to
            understand the challenges affecting the MSME sector, and through
            smart loan solutions, we aim to support our clients&#39;
            profitability, resulting in sustainable growth for both them and
            ourselves.
            <br />
            <br />
            Ambit&#39;s defining value: Our ability to deliver the right
            solutions on time, ensuring a smooth and hassle-free loan journey
            with outstanding customer support every step of the way.
            <br />
            <br />
          </div>
        </div>

        <Vision />
        <Values />
        <LeaderShip />
      </div>
      <NewsLetter />
    </main>
  );
};

export default VisionPage;
