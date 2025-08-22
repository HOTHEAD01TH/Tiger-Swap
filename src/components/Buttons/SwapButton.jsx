import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import { Button } from "@mui/material"
import CryptoJS from 'crypto-js';
import { useEffect, useState } from 'react';
import { useSwapContext } from "../../context/SwapContext";


const SwapButton = ({ sx = {}, wallet, children, fit, ...props }) => {

    const [loading, setLoading] = useState(false);
    const [connecting, setConnecting] = useState(false);

    const { isDark } = useSwapContext();

    return (
        <>
            <Button
                // disabled={!isConnected || token.amountToApprove < Number(0)}
                variant="contained"
                disableElevation
                sx={{
                    fontWeight: 400,
                    color: isDark ? "#222222" : "black",
                    bgcolor: isDark ? "#CCFF00" : "#CCFF00",
                    width: fit ? "fit-content" : "100%",
                    "&:hover": {
                        bgcolor: "#B3E600",
                    },
                    ...sx,
                }}
                {...props}
            >
                {wallet && (
                    <AccountBalanceWalletOutlinedIcon fontSize="small" sx={{ mr: 0.7 }} />
                )}
                {(loading || connecting) ? (loading ? '⏳ Swapping...' : '⏳ Connecting...') : 'Swap'}
            </Button>
        </>
    );
};

export default SwapButton;
