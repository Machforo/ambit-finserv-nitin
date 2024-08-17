"use client";
import apiUrls from "@/src/apis/urls";
import useGetQuery from "@/src/hooks/getQuery.hook";
import React, { useEffect, useState } from "react";
import banner from "@/src/assets/images/banner/bannerr1.jpeg";
import banner1 from "@/src/assets/images/banner/secondbanner.jpeg";
import banner2 from "@/src/assets/images/banner/bannerr3.jpeg";
import HeroSection from "@/src/components/heroSection";
import BackToTop from "@/src/components/BackToTop";
import ChatWithUs from "@/src/components/ChatWithUs";
import NewsLetter from "@/src/components/newsLetter";
import Image from "next/image";

export default function AwardDetailPage({ params }) {
  const id = params.id;
  const [award, setAward] = useState({});
  const { getQuery } = useGetQuery();
  useEffect(() => {
    const fetchedAwards = async () => {
      try {
        const result = await getQuery({
          url: apiUrls?.awards?.getAllAwards,
        });

        const filteredAward = result.data.find((item) => item._id === id);
        setAward(filteredAward);
      } catch (err) {
        console.log(err);
      }
    };
    fetchedAwards();
  }, [id]);

  const sliderImages = [
    {
      image: banner,
      heading1: "Achieve Your Milestones",
      heading2: "with Our Business Loans",
    },
    {
      image: banner1,
      heading1: "Scale Up Your Business",
      heading2: "Amplify Your Profit",
    },
    {
      image: banner2,
      heading1: "Scale Up Your Business",
      heading2: "Amplify Your Profit",
    },
  ];

  return (
    <>
      <BackToTop />
      <HeroSection sliderImages={sliderImages} />
      {Object.keys(award).length > 0 && (
        <div className="max-w-7xl mx-2 sm:mx-auto my-20 ">
          <h1
            // data-aos="fade-up"
            // data-aos-duration="700"
            className="text-5xl font-bold mb-6 "
          >
            {award.title}
          </h1>
          <div>
            <div>
              <Image
                // data-aos="fade-up"
                // data-aos-duration="700"
                src={award.image}
                layout="fill"
                objectFit="cover"
                alt=""
                className="hover:scale-110 transition-all duration-200 ease-in-out h-96 w-96 float-right"
              />
            </div>
            <p
              // data-aos="fade-up"
              // data-aos-duration="700"
              className="text-lg text-justify"
            >
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Earum a
              fugiat ipsam maxime neque error, dolores, fuga numquam eum quis
              ratione, autem consequuntur atque asperiores quos vel ut deserunt
              minima? Ducimus voluptatum dignissimos eum repellendus. Quam, cum
              magnam. Placeat repellendus totam recusandae non delectus eveniet
              id aspernatur eius consectetur repudiandae a, fuga labore vitae,
              consequuntur praesentium asperiores. Quas, aut cumque. Illum nemo
              expedita ex quibusdam earum. Accusamus officia minus accusantium
              sint perferendis odit sit quisquam repellendus reprehenderit neque
              aut dolore velit molestiae delectus, cupiditate ab ipsam
              consequuntur est! Perferendis, sequi. Molestiae tempora facilis
              nulla deserunt tempore placeat nostrum iure, mollitia architecto
              aspernatur nesciunt vitae praesentium eos a assumenda expedita
              ullam, perferendis ex eum debitis. Animi sed deleniti dignissimos
              facere blanditiis? Deleniti aliquid ad, ullam, culpa dolore
              ducimus repudiandae quasi harum, voluptatum ipsa porro natus.
              Eligendi officia nostrum sequi illum dolore iusto est? Natus sed
              in sint ipsam mollitia, laboriosam doloribus. Natus veniam ex
              dignissimos impedit nemo magnam assumenda maiores alias deserunt
              distinctio aliquam totam, harum quo debitis sint praesentium
              voluptates dicta doloribus tempora. Placeat quia distinctio nam
              harum laboriosam necessitatibus. Harum sunt atque quo hic quam
              ullam labore perferendis distinctio adipisci, nobis ad numquam
              provident minus dolorem molestiae alias sapiente voluptatum ab.
              Aliquam ex nostrum provident quaerat aperiam assumenda laudantium?
              Autem delectus, velit sint reiciendis accusantium in veniam earum
              itaque, expedita modi laborum consequuntur tenetur? Fuga nisi
              itaque corrupti incidunt voluptate modi, optio aut assumenda
              debitis a, reiciendis voluptatum praesentium? Nemo hic nam enim ea
              facilis libero similique illo. Doloremque error atque voluptas
              quibusdam nesciunt doloribus id laudantium repellendus repellat
              odit, harum accusamus nostrum blanditiis veritatis nihil, fuga
              enim. Sunt? Cupiditate quaerat laborum praesentium rerum
              perspiciatis porro, odio quia. Dolor et, hic soluta inventore
              voluptas maxime ad esse libero nulla sunt dolore vitae ducimus
              dignissimos suscipit officiis est quo commodi. Repellendus sed
              iusto labore. Repellendus temporibus ratione reprehenderit,
              accusamus ducimus saepe facilis blanditiis aut modi ab magni,
              consectetur non. Placeat enim quos laboriosam nemo incidunt omnis
              ullam! Maiores, nihil mollitia. Reiciendis nesciunt perspiciatis
              autem similique itaque ad qui consequatur eveniet eligendi neque
              quo beatae quidem, provident quod ducimus earum tenetur. Eaque
              earum similique facilis accusamus quod, nostrum doloremque
              adipisci ab! Unde, voluptatum eaque aut rerum ea natus animi
              fugiat molestiae earum maiores alias beatae quod reprehenderit
              minima voluptates laborum cupiditate pariatur ex totam dolorem
              nihil placeat suscipit necessitatibus doloribus? Quos. Velit,
              consequatur tempora tenetur amet error animi excepturi id eius?
              Quod, et neque accusamus praesentium iure, id quo veniam, modi
              earum natus hic molestias ab minima consequatur corrupti sequi
              aliquid. Sit nihil quibusdam ratione. Laudantium voluptates
              debitis culpa eius odit. Rem ratione tempore ipsa, esse eligendi
              quos rerum ab hic earum illum, ea ut magni fugiat maiores dolore
              necessitatibus veniam? Earum asperiores explicabo non ipsam ab
              facere fugiat cupiditate consectetur eaque quia consequatur
              eligendi voluptate consequuntur beatae totam quidem reiciendis
              iste saepe quos nemo, omnis, corporis quod qui? Laudantium, a.
              Nemo sunt laudantium quibusdam nam. Veritatis porro vero natus quo
              amet alias aut eos soluta quas consequatur. Sint enim, deleniti
              eligendi maiores ad laudantium similique culpa nihil ullam,
              repellat odit? Sed, commodi laborum. Itaque eos fugit magnam
              numquam, dolore nulla minima enim autem, quaerat perspiciatis
              architecto deserunt, libero magni sint nemo earum nihil! Velit
              nihil accusamus impedit, delectus dolor id? Doloribus quas fugiat
              expedita deserunt libero dolorem nulla ut dolorum architecto?
              Quidem autem et, ullam dolores velit unde doloribus aperiam ut
              sapiente dolorem quasi, optio consectetur ipsa labore modi
              perspiciatis! Nemo illo dolores voluptate nobis modi amet ipsa,
              porro officiis? Hic voluptate odit distinctio nihil aliquid saepe
              sint deserunt rerum consequatur, amet quo quidem voluptatibus,
              mollitia molestiae molestias eaque ipsam!
            </p>
          </div>
        </div>
      )}
      <NewsLetter />
    </>
  );
}
