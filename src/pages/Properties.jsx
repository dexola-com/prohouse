import { useState } from "react";
import { Button, Card, Container } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation } from "swiper/modules";
import { motion } from "framer-motion";
import CountDown from "../components/functions/CountDown";
import AnimationTitles from "../components/functions/AnimationTitles";

import forestHouse from "../images/properties/picture-of-a-wooden-building-in-the-forest.webp";
import stanHouse from "../images/properties/pexels-stan-krotov-12737424 1.webp";
import rachelHouse from "../images/properties/pexels-rachel-claire-8112843 1.webp";
import davidHouse from "../images/properties/david-kovalenko-9-qFzV9a2Zc-unsplash.webp";
import houseBig1 from "../images/properties/house_big-1.webp";
import houseBig from "../images/properties/house_big.webp";

const TABS = ["All", "Cottage", "Chalet", "Manor", "Penthouse", "Farmhouse", "Duplex"];

const PROPERTIES = [
  { id: 1, img: forestHouse, name: "Cottage «Forrest 1»", agency: "@Red Oak Realty", h: 9, m: 45, s: 8, eth: "29.71", liked: false },
  { id: 2, img: stanHouse, name: "Freshness", agency: "@ERA Ukraine Real Estate", h: 29, m: 15, s: 10, eth: "14.81", liked: true },
  { id: 3, img: rachelHouse, name: "Wish house", agency: "@UA real estate agency", h: 23, m: 6, s: 1, eth: "16.62", liked: false },
  { id: 4, img: davidHouse, name: "Spruce", agency: "@Dream House", h: 10, m: 30, s: 58, eth: "17.01", liked: false },
  { id: 5, img: houseBig1, name: "Residence Rybna", agency: "@UA real estate agency", h: 18, m: 21, s: 8, eth: "29.71", liked: false },
  { id: 6, img: houseBig, name: "Blue Sky", agency: "@ERA Ukraine Real Estate", h: 23, m: 16, s: 11, eth: "17.31", liked: false },
  { id: 7, img: forestHouse, name: "Cottage «Forrest 2»", agency: "@Red Oak Realty", h: 9, m: 45, s: 8, eth: "29.71", liked: false },
  { id: 8, img: stanHouse, name: "Freshness II", agency: "@ERA Ukraine Real Estate", h: 29, m: 15, s: 10, eth: "14.81", liked: true },
  { id: 9, img: rachelHouse, name: "Dream home", agency: "@UA real estate agency", h: 23, m: 6, s: 1, eth: "16.62", liked: false },
  { id: 10, img: davidHouse, name: "Spruce II", agency: "@Dream House", h: 10, m: 30, s: 58, eth: "17.01", liked: false },
  { id: 11, img: houseBig1, name: "Rybna II", agency: "@UA real estate agency", h: 18, m: 21, s: 8, eth: "29.71", liked: false },
  { id: 12, img: houseBig, name: "Blue Sky II", agency: "@ERA Ukraine Real Estate", h: 23, m: 16, s: 11, eth: "17.31", liked: false },
];

function Properties() {
  const [activeTab, setActiveTab] = useState("Cottage");
  const [likedCards, setLikedCards] = useState(
    Object.fromEntries(PROPERTIES.map((p) => [p.id, p.liked]))
  );

  function toggleLike(id) {
    setLikedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="properties">
      <Container>
        <AnimationTitles className="title mx-auto" title="Discover more properties" />

        {/* Tabs */}
        <div className="tabs d-flex justify-content-start justify-content-sm-center align-items-center flex-nowrap w-lg-50">
          <Swiper
            className="mySwiper overflow-none"
            grabCursor={true}
            spaceBetween={15}
            breakpoints={{ 0: { slidesPerView: 3 }, 768: { slidesPerView: 6 } }}
          >
            {TABS.map((tab) => (
              <SwiperSlide key={tab}>
                <Button
                  className={`ms-0 bg-black-100 border-0${activeTab === tab ? " active" : ""}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </Button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Cards */}
        <motion.div initial={{ x: -80 }} whileInView={{ x: 0 }} transition={{ duration: 0.8 }}>
          <Swiper
            slidesPerView={4}
            spaceBetween={15}
            grabCursor={true}
            loop={true}
            pagination={{ clickable: true, dynamicBullets: true }}
            breakpoints={{
              0: { slidesPerView: 1 },
              520: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              992: { slidesPerView: 4 },
              1198: { slidesPerView: 5 },
            }}
            navigation={true}
            modules={[Pagination, Navigation]}
            className="mySwiper mt-4"
          >
            {PROPERTIES.map((prop) => (
              <SwiperSlide key={prop.id}>
                <Card className="bg-black-100 rounded">
                  <Card.Body className="p-2">
                    <div className="rounded overflow-hidden position-relative">
                      <Card.Img variant="top" alt={prop.name} src={prop.img} />
                      <i
                        className={
                          likedCards[prop.id]
                            ? "fa-solid fa-heart like text-danger"
                            : "fa-regular fa-heart like"
                        }
                        onClick={() => toggleLike(prop.id)}
                      ></i>
                    </div>
                    <h5 className="mt-2 text-white fw-normal">{prop.name}</h5>
                    <p className="gray-90">{prop.agency}</p>
                    <div className="d-flex">
                      <div className="me-3">
                        <CountDown h={prop.h} m={prop.m} s={prop.s} />
                        <span className="gray-90">Remaining Time</span>
                      </div>
                      <div>
                        <h6 className="text-white">{prop.eth} ETH</h6>
                        <span className="gray-90">Current Bid</span>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </Container>
    </div>
  );
}

export default Properties;
