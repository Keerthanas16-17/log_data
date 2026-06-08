import { Chip } from "@mui/material";

const LOG_LEVEL_COLOR: any = {
  CRITICAL: {
    backgroundColor: "#FFE3E3",
    color: "#C92A2A",
  },

  ERROR: {
    backgroundColor: "#FFD8D8",
    color: "#ea3f3f",
  },

  WARN: {
    backgroundColor: "#FFF3BF",
    color: "#E67700",
  },

  INFO: {
    backgroundColor: "#D3F9D8",
    color: "#99b156",
  },

  SUCCESS: {
    backgroundColor: "#D8F5A2",
    color: "#0ecc11",
  },

  DEBUG: {
    backgroundColor: "#D0EBFF",
    color: "#1864AB",
  },
};

const DEFAULT_COLOR = {
  backgroundColor: "#CED4DA",
  color: "#495057",
};

type LogLevelProps = {
  log: string;
};

const LogLevel = ({ log }: LogLevelProps) => {
  const chipColor = LOG_LEVEL_COLOR[log];

  return (
    <Chip
      label={log}
      sx={{
        ...chipColor,
        fontWeight: 900,
      }}
    />
  );
};

export default LogLevel;
