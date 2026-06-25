import { Swiper, SwiperSlide } from "swiper/react";
import { motion } from "framer-motion";
import AnimationTitles from "../components/functions/AnimationTitles";

import logo01 from "../images/developers/logo-01.png";
import logo02 from "../images/developers/logo-02.png";
import logo03 from "../images/developers/logo-03.png";
import logo04 from "../images/developers/logo-04.png";
import logo05 from "../images/developers/logo-05.png";
import logo06 from "../images/developers/logo-06.png";
import logo07 from "../images/developers/logo-07.png";
import logo08 from "../images/developers/logo-08.png";
import logo09 from "../images/developers/logo-09.png";
import logo10 from "../images/developers/logo-10.png";
import logo11 from "../images/developers/logo-11.png";
import logo12 from "../images/developers/logo-12.png";
import logo13 from "../images/developers/logo-13.png";

const ROW_ONE = [
  { logo: logo01, name: "UA real house" },
  { logo: logo02, name: "ERA Ukraine Real Estate" },
  { logo: logo03, name: "Happy Neighbor" },
  { logo: logo04, name: "American Home Agents" },
  { logo: logo05, name: "Ukr Home Agents" },
  { logo: logo06, name: "UA real estate agency" },
];

const ROW_TWO = [
  { logo: logo07, name: "Red Oak Realty" },
  { logo: logo08, name: "Dream House" },
  { logo: logo09, name: "Leading Real Estate Companies" },
  { logo: logo10, name: "Home Partners of World" },
  { logo: logo11, name: "Red Oak Realty" },
  { logo: logo13, name: "American Home Agents" },
  { logo: logo12, name: "UA real estate agency" },
];

function Developers() {
  return (
    <div className="developers">
      <div className="container-fluid">
        <AnimationTitles
          title="Our the best developers"
          className="title mx-auto"
        />
        <p className="gray-50 text-center mb-5">
          The value of real estate can be affected by its utility, project, and
          demand.
        </p>

        <motion.div
          initial={{ x: -80 }}
          whileInView={{ x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Swiper
            className="mySwiper overflow-none justify-content-start"
            grabCursor={true}
            slidesPerView={5}
            breakpoints={{
              0: { slidesPerView: 2 },
              596: { slidesPerView: 3 },
              998: { slidesPerView: 4 },
              1198: { slidesPerView: 5 },
            }}
          >
            {ROW_ONE.map((dev, i) => (
              <SwiperSlide key={i}>
                <div className="d-flex justify-content-between align-items-center py-2 px-3">
                  <img className="pe-3" src={dev.logo} alt={dev.name} />
                  <h6 className="text-white m-0">{dev.name}</h6>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        <motion.div
          initial={{ x: 80 }}
          whileInView={{ x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Swiper
            className="mySwiper overflow-none"
            spaceBetween={50}
            grabCursor={true}
            slidesPerView={4}
            breakpoints={{
              0: { slidesPerView: 2 },
              596: { slidesPerView: 3 },
              1298: { slidesPerView: 5 },
            }}
          >
            {ROW_TWO.map((dev, i) => (
              <SwiperSlide key={i}>
                <div className="d-flex justify-content-between align-items-center py-2 px-3">
                  <img className="pe-3" src={dev.logo} alt={dev.name} />
                  <h6 className="text-white m-0">{dev.name}</h6>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </div>
  );
}

export default Developers;
