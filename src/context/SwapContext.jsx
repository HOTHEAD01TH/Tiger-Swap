import { ethers } from "ethers";
import { useSnackbar } from "notistack";
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import LoadingPopup from "../components/Loaders/LoadingPopup";
import {
  checkAllowance,
  checkAndApproveAllowance,
  fetchQuote,
  fetchTokens,
  generateSwap,
  signTransaction,
} from "../lib/1inch";
import { parseQtyToWei, parseWeiToQty } from "../utils/helpers";
import { useDynamicContext } from '@dynamic-labs/sdk-react-core';

const ERROR = (err) => {
  return (
    err?.response?.data?.description ||
    err?.message ||
    "Error, please view console."
  );
};

const SwapContext = createContext();

export const SwapContextProvider = ({ children }) => {

  const gweiPrice = 1000000;
  
  const { primaryWallet } = useDynamicContext();

  const [hasAllowance, setHasAllowance] = useState(true);
  const [quote, setQuote] = useState({ to: 0, gas: 0 });
  const [conversion, setConversion] = useState({});
  const [tokens, setTokens] = useState([]);
  const [quantity, setQuantity] = useState(0);
  const [fromToken, setFromToken] = useState({});
  const [toToken, setToToken] = useState({});
  const [loadingPopup, setLoadingPopup] = useState(null);
  const [ercBal, setErcBal] = useState(0.0);
  const [btcPrice, setBtcPrice] = useState(99000)
  const [isDark, setIsDark] = useState(true);

  const { enqueueSnackbar } = useSnackbar();

  const qtyInWei = parseQtyToWei(quantity, fromToken?.decimals) || 0;

  const closeLoadingPopup = () => {
    setLoadingPopup(null);
  };

  useMemo(() => {
    const getTokens = async () => {
      const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd');
      const data = await response.json();
      const btcPrice = data.bitcoin.usd;
      const _tokens = await fetchTokens();


      setFromToken(_tokens?.find((i) => i.symbol === "USDT"));
      setToToken(_tokens?.find((i) => i.symbol === "BTC"));
      setTokens(_tokens);
      setBtcPrice(btcPrice);
    };
  
    getTokens();
  }, []);

  // Check if user has allowance
  useEffect(() => {
    getQuote();
  }, [fromToken, primaryWallet, quantity]);


  const switchTokens = () => {
    const _to = toToken;
    setToToken(fromToken);
    setFromToken(_to);
    setQuantity(0);
  };

  const getQuote = async () => {
    try {
      setQuote({
        to: Number(quantity/btcPrice).toFixed(5)
      });
    } catch (error) {
      console.log(error);
      enqueueSnackbar(ERROR(error), {
        variant: "error",
        autoHideDuration: 7000,
      });
    }
  };

  const swapTokens = async () => {
    if (!primaryWallet?.address) return;

    try {
      setLoadingPopup({
        title: "Sign transaction",
        message: "Please, sign transaction in your wallet",
      });

      const allowance = await checkAndApproveAllowance(
        fromToken.address,
        primaryWallet?.address,
        qtyInWei
      );

      console.log("1) allowance", allowance);

      if (allowance.signAllowance) {
        await signTransaction({
          ...allowance.data,
        });
      }

      const txData = await generateSwap(
        fromToken?.address,
        toToken?.address,
        quote?.fromTokenAmount,
        primaryWallet?.address,
        5
      );

      console.log("2) TX received: ", txData);

      const obj = {
        to: String(txData?.to),
        from: String(txData?.from),
        data: String(txData?.data),
        // gasLimit: String(txData?.gas),
        // gasPrice: String(txData?.gasPrice),
        value: String(txData?.value), //quote?.fromTokenAmount,
      };

      console.log("3) Making transaction with data: ", obj);

      // const signature = await sdk.wallet.sign(txData?.data);

      // console.log(signature);

      setLoadingPopup({
        title: "Making transaction",
        message: "Please wait for the transaction to complete.",
      });

      await sdk.wallet.sendRawTransaction({ ...obj }).then((transaction) => {
        console.log("4) transaction made:", transaction);
        setLoadingPopup(null);
      });

      return null;

      // // SEND THE TRANSACTION
      // const provider = new ethers.providers.Web3Provider(
      //   window.ethereum,
      //   "any"
      // );
      // // get a signer wallet!
      // const signer = provider.getSigner();

      // await signer
      //   .sendTransaction({
      //     to: String(txData?.to),
      //     from: String(txData?.from),
      //     data: String(txData?.data),
      //     gasLimit: String(txData?.gas),
      //     value: String(txData?.value), //quote?.fromTokenAmount,
      //   })

      //   .then((transaction) => {
      //     console.log("4) transaction made:", transaction);
      //     setLoadingPopup(null);
      //   });
    } catch (error) {
      console.log("ERROR:", error);
      setLoadingPopup(null);
      enqueueSnackbar(ERROR(error), {
        variant: "error",
        autoHideDuration: 5000,
      });
    }
  };

  return (
    <SwapContext.Provider
      value={{
        address: primaryWallet?.address,
        isConnected: primaryWallet?.isConnected,
        tokens,
        fromToken,
        setFromToken,
        toToken,
        setToToken,
        switchTokens,
        conversion,
        quantity,
        setQuantity,
        quote,
        getQuote,
        swapTokens,
        loadingPopup,
        closeLoadingPopup,
        hasAllowance,
        ercBal,
        setErcBal,
        isDark,
        setIsDark
      }}
    >
      {children}

      {!!loadingPopup && <LoadingPopup />}
    </SwapContext.Provider>
  );
};

export const useSwapContext = () => useContext(SwapContext);
