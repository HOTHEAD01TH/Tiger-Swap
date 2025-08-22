import { Button } from "@mui/material";
import React from "react";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { useNavigate } from "react-router-dom";

const LaunchButton = ({ sx = {}, ...props }) => {
  const navigate = useNavigate();

  return (
    <Button
      variant="contained"
      sx={{ borderRadius: 4, ...sx, bgcolor: "#CCFF00", color: "#111111", fontSize: "20px", ":hover": {bgcolor: "#B3E600"} }}
      onClick={() => navigate("/swap")}
      {...props}
    >
      Trade Now
      <KeyboardArrowRightIcon />
    </Button>
  );
};

export default LaunchButton;
