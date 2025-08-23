import {
  Stack,
  useTheme,
} from "@mui/material"

import {
  DynamicWidget
} from "@dynamic-labs/sdk-react-core";;;
import { useNavigate } from "react-router-dom";
import logo from "../../assets/tiger.mp4";


import { useDynamicContext } from '@dynamic-labs/sdk-react-core';


import { useSwapContext } from "../../context/SwapContext";

import './logo.css';

const LinkButton = ({ children, ...props }) => (
  <Stack
    direction="row"
    alignItems="center"
    spacing={0.2}
    sx={{
      cursor: "pointer",
      color: "text.secondary",
      "&:hover": { color: "text.primary" },
    }}
    {...props}
  >
    {children}
  </Stack>
);

const SwapNavbar = () => {
  const theme = useTheme();
  const navigate = useNavigate();

  const { isDark } = useSwapContext();

  const { setShowAuthFlow, primaryWallet, handleLogOut } = useDynamicContext();


  return (
    <>
      <div className={`w-full ${isDark ? "bg-[#000000] text-white" : "bg-[#000000] text-white"}`}>
        <nav className="">
          <div className="flex justify-between items-center px-1 h-16">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
              <video
                className="h-10 w-auto" 
                src={logo}
                alt="TigerSwap Logo" 
                autoPlay
                loop
                muted
                playsInline
          
              />
              <span className="text-2xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-600 bg-clip-text text-transparent font-crypto">
                TigerSwap
              </span>
            </div>

            {
              !primaryWallet ?
              <button onClick={() => { setShowAuthFlow(true) }}  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-xl font-medium hover:from-yellow-600 hover:to-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl font-crypto">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              Connect Wallet
            </button>
                :
                <button onClick={async () => {
                  handleLogOut()

                }} className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-xl font-medium hover:from-yellow-600 hover:to-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl font-crypto">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                Disconnect Wallet
              </button>
            }

          </div>
        </nav>
      </div>

    </>
  );
};

export default SwapNavbar;
