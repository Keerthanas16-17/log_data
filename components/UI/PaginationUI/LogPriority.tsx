" use client";
import { Box, Rating } from "@mui/material";

type LogPriorityProps = {
  priority: number;
};

const LogPriority = ({ priority }: LogPriorityProps) => {
  return (
    <Box sx={{ display: "flex", alignItems: "center" }}>
      <Rating value={priority} readOnly size="small" />
    </Box>
  );
};

export default LogPriority;
