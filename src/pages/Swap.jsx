import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import LoadingRouter from "../components/Loaders/LoadingRouter";
import SwapNavbar from "../components/Navbars/SwapNavbar";
import SwapBox from "../containers/SwapBox";

import Footer from "../components/Footer";

import { useSwapContext } from "../context/SwapContext";

const Swap = () => {
  const [isLoading, setIsLoading] = useState(true);

  const { isDark } = useSwapContext();

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  }, []);

  if (isLoading) return <LoadingRouter />;

  return (
    <div className={`min-h-screen bg-cover bg-center bg-no-repeat ${isDark ? "bg-[#111827]" : "bg-white"}`} style={{ backgroundImage: "url('/src/assets/images/bg.png')" }}>
      {/* Navbar */}
      <SwapNavbar />

      {/* Box */}
      <Box sx={{ my: 8}}>
        <SwapBox />
      </Box>

      
      <Footer />
    </div>
  );
};

export default Swap;
