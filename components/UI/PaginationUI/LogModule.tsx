"use client";
import { Chip } from "@mui/material";

type LogModuleProps = {
  module: string;
};

const LogModule = ({ module }: LogModuleProps) => {
  return (
    <Chip
      label={module}
      size="small"
      variant="outlined"
      sx={{ color: "#1674e6", fontWeight: 700 , borderColor: "#1674e6" }}
    />
  );
};

export default LogModule;
