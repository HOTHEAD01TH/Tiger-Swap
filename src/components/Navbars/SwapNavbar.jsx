import {
  Stack,
  useTheme,
} from "@mui/material"

import {
  DynamicWidget
} from "@dynamic-labs/sdk-react-core";;;
import { useNavigate } from "react-router-dom";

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
      <div className={`w-full  ${isDark ? "bg-[#1A2333] text-white" : "bg-white"} `}>
        <nav className="">
          <div className="flex justify-between items-center px-1 h-16">
            <div className="flex items-center">
              <span onClick={() => navigate("/")} className="cursor-pointer text-yellow-400 font-bold ">
                <img className='h-[50px] object-contain' src="/nabvar_logo.gif" alt="" /></span>
            </div>

            {
              !primaryWallet ?
                <button onClick={() => { setShowAuthFlow(true) }} className=" h-fit bg-[#CCFF00] font-ibm text-[#222222] px-3 py-1 rounded-xl text-[16px] ">
                  <img
                    src="/connect.png"
                    alt="Connect Wallet"
                    className="w-28 "
                  />
                </button>
                :
                <button onClick={async () => {
                  handleLogOut()

                }} className="bg-[#CCFF00] font-englebert text-[#222222] h-fit px-3 py-1 rounded-xl text-[16px] ">
                  <img
                    src="/disconnect.png"
                    alt="Connect Wallet"
                    className="w-28 "
                  />
                </button>
            }

          </div>
        </nav>
      </div>

    </>
  );
};

export default SwapNavbar;
