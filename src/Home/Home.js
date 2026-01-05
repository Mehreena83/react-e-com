import React from "react";
import { Carousel } from "react-bootstrap";
import Offer from "./Offers";
function Home() {
  return (
    <div style={{marginTop:"90px"}}>
      <Carousel fade interval={1000}>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/66faf3950cda0b7a.png?q=60"
            alt="First slide"
            style={{ height: "40vh", objectFit: "fill" }}
          />
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/74f0ad81e44e6e6f.jpg?q=60"
            alt="Second slide"
            style={{ height: "40vh", objectFit: "fill" }}
          />
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/1f9c9ad24c2bc37b.jpg?q=60"
            alt="Third slide"
            style={{ height: "40vh", objectFit: "fill" }}
          />
        </Carousel.Item>
      </Carousel>
      <Offer />
    </div>
  );
}

export default Home;
