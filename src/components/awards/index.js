'use client';
import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import apiUrls from '@/src/apis/urls';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import AwardCard from './awardsCard';
import useGetQuery from '@/src/hooks/getQuery.hook';
const AwardsSection = () => {
  const [award, setAward] = useState([]);
  const { getQuery } = useGetQuery();
  useEffect(() => {
    const fetchedAwards = async () => {
      //      setLoading(true);
      await getQuery({
        url: apiUrls?.awards?.getAllAwards,
        onSuccess: (result) => {
          console.log(result.data, 'data');
          setAward((prevState) => result.data);
          //  setData(result?.data);
          //    setLoading(false);
        },
        onFail: (err) => {
          console.log(err);

          //      setLoading(false);
        },
      });
    };

    fetchedAwards();
  }, []);

  return (
    <div className="pt-4" style={{ marginTop: '' }}>
      <h2 className="uppercase text-4xl font-bold text-center text-[#2d292d] mt-52 mb-16">
        Awards
      </h2>
      <div>
        <Swiper
          navigation={true}
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            768: {
              slidesPerView: 2,
              spaceBetween: 30,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 40,
            },
          }}
          className="max-w-[1100px] mx-auto"
        >
          {award.length > 0 &&
            award?.map((item,index) => {
              return (
                <SwiperSlide key={index}>
                  <AwardCard
                    image={item.image}
                    description={<span>{item.title}</span>}
                  />
                </SwiperSlide>
              );
            })}
          {/* <SwiperSlide>
            <AwardCard
              image={Award1}
              description={
                <span>
                  NBFC Company <br />
                  Of the Year 2022
                </span>
              }
            />
          </SwiperSlide>

          <SwiperSlide>
            <AwardCard
              image={Award2}
              description={
                <span>
                  Future Digital <br /> Leader 2023
                </span>
              }
            />
          </SwiperSlide>
          <SwiperSlide>
            <AwardCard
              image={Award3}
              description={
                <span>
                  Best Fraud <br /> Control Initiative
                </span>
              }
            />
          </SwiperSlide>
          <SwiperSlide>
            <AwardCard
              image={Award4}
              description={
                <span>
                  Best Fraud <br /> Control Initiative
                </span>
              }
            />
          </SwiperSlide> */}
        </Swiper>
      </div>
    </div>
  );
};

export default AwardsSection;
