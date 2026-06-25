import { Container } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { motion } from "framer-motion";

import stellar from "../images/partners/stellar.png";
import blockport from "../images/partners/blockport.png";
import fantom from "../images/partners/fantom.png";
import onfido from "../images/partners/onfido.png";
import tr from "../images/partners/tr.png";
import qa from "../images/partners/qa.png";

const PARTNERS = [
  { img: stellar, name: "Stellar" },
  { img: blockport, name: "Blockport" },
  { img: fantom, name: "Fantom" },
  { img: onfido, name: "Onfido" },
  { img: tr, name: "TR" },
  { img: qa, name: "QA" },
];

function Partners() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="partners"
    >
      <Container className="d-flex align-items-center flex-nowrap overflow-hidden">
        <Swiper
          className="mySwiper"
          loop={true}
          grabCursor={true}
          breakpoints={{
            0: { slidesPerView: 2 },
            520: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            992: { slidesPerView: 5 },
            1198: { slidesPerView: 5 },
          }}
        >
          {PARTNERS.map((p) => (
            <SwiperSlide key={p.name}>
              <img src={p.img} alt={p.name} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </motion.div>
  );
}

export default Partners;
