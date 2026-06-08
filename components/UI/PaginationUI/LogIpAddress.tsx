"use client";
import ReactCountryFlag from "react-country-flag";
import { Tooltip, Box } from "@mui/material";
type LogIpAddressProps = {
  ipAddress: string;
  location: string;
  countryCode: string;
};

const LogIpAddress = ({
  ipAddress,
  location,
  countryCode,
}: LogIpAddressProps) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(ipAddress);
  };
  return (
    <Tooltip title={location}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <ReactCountryFlag
          countryCode={countryCode}
          svg
          style={{ width: "1.2em", height: "1.2em" }}
        />
        <span onClick={handleCopy}>{ipAddress}</span>
      </Box>
    </Tooltip>
  );
};

export default LogIpAddress;
