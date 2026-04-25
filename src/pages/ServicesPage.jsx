import React from "react";
import { Helmet } from "react-helmet";

import Services from "../components/services/ServicesMain";

const ServicesPage = () => {
  return (
    <>
      <Helmet>
        <title>Visibla Solutions | Services</title>
        <meta
          name="description"
          content="Expert IT Solutions: Web development, mobile app development, and custom software development. Innovate with our comprehensive development solutions."
        />
      </Helmet>
      <Services />
    </>
  );
};

export default ServicesPage;
