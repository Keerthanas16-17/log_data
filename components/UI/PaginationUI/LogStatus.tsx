"use client";
import { Chip } from "@mui/material";

const LOG_STATUS_COLOR: any = {
  Completed: {
    backgroundColor: "#D3F9D8",
    color: "#2B8A3E",
  },

  Failed: {
    backgroundColor: "#FFE3E3",
    color: "#C92A2A",
  },

  Running: {
    backgroundColor: "#FFF3BF",
    color: "#E67700",
  },
};

const DEFAULT_COLOR = {
  backgroundColor: "#D0EBFF",
  color: "#1864AB",
};

type LogStatusProps = {
  status: string;
};

const LogStatus = ({ status }: LogStatusProps) => {
  const chipColor = LOG_STATUS_COLOR[status] || DEFAULT_COLOR;

  return (
    <Chip
      label={status}
      size="small"
      avatar={
        <span
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            backgroundColor: chipColor.color,
            display: "inline-block",
          }}
        />
      }
      sx={{
        ...chipColor,
        fontWeight: 900,
      }}
    />
  );
};

export default LogStatus;
