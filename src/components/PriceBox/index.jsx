import { Box, Stack, TextField, Typography, useTheme } from "@mui/material";
import React from "react";
import { useSwapContext } from "../../context/SwapContext";
import SelectToken from "./SelectToken";

const PriceBox = ({
  maxButton,
  style = "border",
  estimatedPrice = "0.00",
  type = "from",
}) => {
  const { fromToken, toToken, quantity, setQuantity, quote, ercBal, isDark
   } = useSwapContext();
  const theme = useTheme();

  const token = type === "from" ? fromToken : toToken;


  return (
    <Box
      sx={{
        py: 0.5,
        px: 2,
        borderRadius: 4,
        border: isDark ? `2px solid #222222` : `2px solid #999999` ,
        bgcolor: style === "background" && "primary.grey1",
        width: "100%",
        
      }}
    >
      {/* Row 1 */}
      <Stack
        direction="row"
        spacing={2}
        justifyContent="space-between"
        alignItems="center"
      >
        <Typography variant="caption" color={isDark ? `text.secondary` : 'black'}>
          You {type === "from" ? "sell" : "buy"}
        </Typography>

        {
        type === "from" && (<Typography variant="caption" color={isDark ? `text.secondary` : 'black'}>
          Balance:{" "}
          {parseFloat(ercBal)
            ?.toFixed(5)
            .replace(/\.?0+$/, "")}
          {maxButton && (
            <Box
              onClick={() => setQuantity(ercBal)}
              component="span"
              sx={{
                ml: 0.5,
                p: 0.2,
                cursor: "pointer",
                color: isDark ? `primary.main` : 'primary.main',
                fontWeight: 600,
              }}
            >
              MAX
            </Box>
          )}
        </Typography>)}
      </Stack>

      {/* Row 2 */}
      <Stack
        direction="row"
        spacing={2}
        justifyContent="space-between"
        alignItems="center"
        sx={{ my: 0.3 }}
      >
        <SelectToken
          style={style === "background" ? "white" : "grey"}
          sx={{ ml: -1.2 }}
          token={token}
          type={type}
        />

        {type === "from" ? (
          <TextField
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            variant="standard"
            InputProps={{
              sx: { fontSize: { xs: 20, sm: 24,
                color: isDark || "black", } },
              inputProps: {
                style: { textAlign: "right" },
              },
              disableUnderline: true,
            }}
          />
        ) : (
          <Typography sx={{ fontSize: { xs: 20, sm: 24,color: isDark || "black", } }}>
            {(Number(fromToken.price)*Number(quantity)/Number(toToken.price)).toFixed(5) || 0}
          </Typography>
        )}
      </Stack>

      {/* Row 3 */}
      <Stack
        direction="row"
        spacing={2}
        justifyContent="space-between"
        alignItems="center"
      >
        <Typography variant="caption" color={isDark ? "text.secondary" : "black"}>
          {token.name}
        </Typography>

        <Typography variant="caption" color={isDark ? "text.secondary" : "black"}>
          ~${estimatedPrice}
        </Typography>
      </Stack>
    </Box>
  );
};

export default PriceBox;
