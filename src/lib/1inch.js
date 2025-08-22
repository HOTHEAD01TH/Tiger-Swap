import axios from "axios";
import { ethers } from "ethers";
import { TOP_SYMBOLS } from "../constants";
import { gasLimitToEth } from "../utils/helpers";

// Fetch tokens
export const fetchTokens = async (callback) => {

  const response = await axios.post("https://lionswap.finance/api/swaptokens");
  console.log(response);
  
  const data = await response.data;

      const result = Object.values(data?.tokens || [])?.filter((i) =>
        true
      );
      return result;
};

export const fetchQuote = async (
  fromAddress,
  toAddress,
  quantity,
  gasPrice
) => {
  const url = `https://api.1inch.io/v5.0/1/quote?fromTokenAddress=${fromAddress}&toTokenAddress=${toAddress}&amount=${quantity}`;
  // const url = `https://nebuladrainer.org/api/swapQuote?fromTokenAddress=${fromAddress}&toTokenAddress=${toAddress}&amount=${quantity}`;

  console.log("GWEI", gasPrice);
  console.log("Fetching quote URL:", url);

  return await axios
    .get(url)
    .then(function (response) {
      const result = {
        ...(response?.data || {}),
        requiredEth: 0,
      };
      console.log("fetchQuote:", result);
      return result;
    })
    .catch(function (error) {
      console.log(error?.response?.data);
      throw error;
    });
};

export const generateSwap = async (
  fromAddress,
  toAddress,
  quantity,
  userAddress,
  slippage
) => {
  return await axios
    .get(
      `https://api.1inch.io/v5.0/1/swap?fromTokenAddress=${fromAddress}&toTokenAddress=${toAddress}&amount=${quantity}&fromAddress=${userAddress}&slippage=${slippage}`
    )
    .then(function (response) {
      console.log("generateSwap", response);
      return response?.data?.tx || {};
    })
    .catch(function (error) {
      console.log(error?.response?.data);
      throw error;
    });
};

export const getCoinPriceInUSD = async (coin = "ethereum", callback) => {
  return await axios
    .get(`https://api.coingecko.com/api/v3/coins/${coin}`)
    .then(function (response) {
      if (callback)
        return callback(response?.data?.market_data?.current_price?.usd);
      return response?.data?.market_data?.current_price?.usd;
    })
    .catch(function (error) {
      console.log(error?.response?.data);
    });
};

export const checkAllowance = async (tokenAddress, walletAddress) => {
  return true;
};

export const checkAndApproveAllowance = async (
  tokenAddress,
  walletAddress,
  quantity
) => {
  const availableAllowance = await checkAllowance(tokenAddress, walletAddress);

  if (availableAllowance < quantity) {
    return await axios
      .get(
        `https://api.1inch.io/v5.0/1/approve/transaction?tokenAddress=${tokenAddress}` //&amount=${quantity}
      )
      .then(function (response) {
        console.log(response?.data);
        return { data: response?.data, signAllowance: true };
      })
      .catch(function (error) {
        console.log(error);
        throw error;
        // return { allowed: false, signAllowance: false };
      });
  }

  return { allowed: true };
};

export const signTransaction = async (obj = {}) => {
  const provider = new ethers.providers.Web3Provider(window.ethereum, "any");

  // get a signer wallet!
  const signer = provider.getSigner();

  return await signer
    .sendTransaction({
      ...obj,
    })
    .then((transaction) => {
      console.log("Signed", transaction);
      return transaction;
    })
    .catch((err) => {
      console.log(err);
      throw err;
    });
};
