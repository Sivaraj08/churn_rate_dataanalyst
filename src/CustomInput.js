import React from "react";
import { TextField } from "@mui/material";

const CustomInput = ({ label, value, onChange }) => {
  return (
    <TextField
      label={label}
      variant="outlined"
      fullWidth
      value={value}
      onChange={onChange}
    />
  );
};

export default CustomInput;
