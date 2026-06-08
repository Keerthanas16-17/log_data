"use client";
import dayjs from "dayjs";
import { Box, Typography } from "@mui/material";
import relativeTime from "dayjs/plugin/relativeTime";
dayjs.extend(relativeTime);
type LogTimeStampProps = {
  timestamp: string;
};
const LogTimeStamp = ({ timestamp }: LogTimeStampProps) => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Typography variant="body2">
        {" "}
        {dayjs(timestamp).format("YYYY-MMM-DD HH:mm:ss")}
      </Typography>

      <Typography sx={{ color: "text.secondary", fontSize: "0.8rem" }}>
        {dayjs(timestamp).fromNow()}
      </Typography>
    </Box>
  );
};

export default LogTimeStamp;
