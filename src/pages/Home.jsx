import React from "react";
import Hero from "../components/Hero";
import FeaturedDestination from "../components/FeaturedDestination";
import ExlusiveOffers from "../components/ExlusiveOffers";
import Testimonial from "../components/Testimonial";
import Newsletter from "../components/Newsletter";

const Home = () => {
  return (
    <>
      <Hero></Hero>
      <FeaturedDestination></FeaturedDestination>
      <ExlusiveOffers></ExlusiveOffers>
      <Testimonial></Testimonial>
      <Newsletter></Newsletter>
    </>
  );
};

export default Home;
