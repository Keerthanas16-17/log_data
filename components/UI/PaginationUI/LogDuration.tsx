"use client";
import { Box, Typography, LinearProgress } from "@mui/material";

type LogDurationProps = {
  duration: number;
  maxDuration: number;
};

const LogDuration = ({ duration, maxDuration }: LogDurationProps) => {
  const value = (duration / maxDuration) * 100;
  return (
    <Box sx={{ width: "100%" }}>
      <LinearProgress variant="determinate" value={value} />
      <Typography
        variant="body2"
        color="textSecondary"
      >{`${duration} ms`}</Typography>
    </Box>
  );
};

export default LogDuration;
