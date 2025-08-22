import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";

import SwapNavbar from "../components/Navbars/SwapNavbar";

import Footer from "../components/Footer";

import { useSwapContext } from "../context/SwapContext";

import MarketOverview from "../components/MarketOverview";

const Market = () => {
  const { isDark } = useSwapContext();

  return (
    <div className={`${isDark ? "bg-[#111827]" : "bg-white"}`}>
      <SwapNavbar />
      <MarketOverview />
      <Footer />
    </div>
  );
};

export default Market;
