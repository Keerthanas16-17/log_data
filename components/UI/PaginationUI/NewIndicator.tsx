import { Box } from "@mui/material";

const NewInddicator = () => {
  return (
    <Box
      sx={{
        width: 10,
        height: 10,
        borderRadius: "50%",
        backgroundColor: "#ca0a06",
        animation: "pulse 1.2s infinite",
        "@keyframes pulse": {
          "0%": {
            transform: "scale(1)",
            opacity: 1,
          },
          "50%": {
            transform: "scale(1.6)",
            opacity: 0.4,
          },
          "100%": {
            transform: "scale(1)",
            opacity: 1,
          },
        },
      }}
    />
  );
};

export default NewInddicator;
