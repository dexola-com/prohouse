import { Container } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import AnimationTitles from "../components/functions/AnimationTitles";

import illus01 from "../images/illustration/01.webp";
import illus02 from "../images/illustration/02.webp";
import illus03 from "../images/illustration/03.webp";
import illus04 from "../images/illustration/04.webp";

const STEPS = [
  {
    num: "1",
    img: illus01,
    title: "Crypto Community",
    desc: "Unprecedented access to investment projects in the real economy globally",
  },
  {
    num: "2",
    img: illus02,
    title: "Asset Owners",
    desc: "Proprietary tools for borderless capital raise",
  },
  {
    num: "3",
    img: illus03,
    title: "Registration",
    desc: "Absolute data security and maximum transparency of all blockchain-based transactions",
  },
  {
    num: "4",
    img: illus04,
    title: "Create Solutions",
    desc: "Decentralized community-ran platform for fundraising",
  },
];

function Join() {
  return (
    <div className="join">
      <Container>
        <Swiper
          grabCursor={true}
          spaceBetween={50}
          slidesPerView={1}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            998: { slidesPerView: 3 },
            1198: { slidesPerView: 4 },
          }}
          className="mySwiper"
        >
          {STEPS.map((step) => (
            <SwiperSlide
              key={step.num}
              className="py-4 px-3 align-items-start flex-column"
            >
              <h4 className="gray-100 mb-5">{step.num}</h4>
              <img src={step.img} alt={step.title} />
              <AnimationTitles
                title={step.title}
                className="text-white mb-4 mt-5 h4"
              />
              <p className="gray-50">{step.desc}</p>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </div>
  );
}

export default Join;
