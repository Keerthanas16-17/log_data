"use client";

import { Chip, Box } from "@mui/material";

type TagsProps = {
  tags: string[];
};

const TAG_COLORS: any = {
  database: {
    backgroundColor: "#FFE3E3",
    color: "#C92A2A",
  },

  production: {
    backgroundColor: "#E7F5FF",
    color: "#1C7ED6",
  },

  failover: {
    backgroundColor: "#FFF3BF",
    color: "#E67700",
  },

  import: {
    backgroundColor: "#D3F9D8",
    color: "#2B8A3E",
  },

  "customer-data": {
    backgroundColor: "#D0EBFF",
    color: "#eda5a5",
  },

  memory: {
    backgroundColor: "#F3D9FA",
    color: "#862E9C",
  },

  alert: {
    backgroundColor: "#FFE8CC",
    color: "#D9480F",
  },

  profile: {
    backgroundColor: "#F3D9FA",
    color: "#862E9C",
  },

  payments: {
    backgroundColor: "#FFD8A8",
    color: "#E8590C",
  },

  gateway: {
    backgroundColor: "#C5F6FA",
    color: "#0C8599",
  },

  cache: {
    backgroundColor: "#E6FCF5",
    color: "#087F5B",
  },

  login: {
    backgroundColor: "#E7F5FF",
    color: "#1971C2",
  },

  security: {
    backgroundColor: "#FFE3E3",
    color: "#C92A2A",
  },

  api: {
    backgroundColor: "#D0EBFF",
    color: "#1864AB",
  },

  latency: {
    backgroundColor: "#FFF4E6",
    color: "#E8590C",
  },

  billing: {
    backgroundColor: "#F3F0FF",
    color: "#5F3DC4",
  },

  invoice: {
    backgroundColor: "#E5DBFF",
    color: "#5F3DC4",
  },

  upload: {
    backgroundColor: "#E6FCF5",
    color: "#087F5B",
  },

  validation: {
    backgroundColor: "#FFF3BF",
    color: "#E67700",
  },

  search: {
    backgroundColor: "#D0EBFF",
    color: "#1864AB",
  },

  disk: {
    backgroundColor: "#FFE3E3",
    color: "#C92A2A",
  },

  critical: {
    backgroundColor: "#FF6B6B",
    color: "#FFFFFF",
  },

  auth: {
    backgroundColor: "#E7F5FF",
    color: "#1971C2",
  },

  session: {
    backgroundColor: "#E6FCF5",
    color: "#087F5B",
  },

  cpu: {
    backgroundColor: "#FFF3BF",
    color: "#E67700",
  },

  reports: {
    backgroundColor: "#F3D9FA",
    color: "#862E9C",
  },

  analytics: {
    backgroundColor: "#D0EBFF",
    color: "#1864AB",
  },

  webhook: {
    backgroundColor: "#FFE3E3",
    color: "#C92A2A",
  },

  integration: {
    backgroundColor: "#E6FCF5",
    color: "#087F5B",
  },

  "feature-flag": {
    backgroundColor: "#E5DBFF",
    color: "#3ae9e9",
  },

  deployment: {
    backgroundColor: "#D0EBFF",
    color: "#1864AB",
  },

  retry: {
    backgroundColor: "#FFF3BF",
    color: "#953388",
  },
};

const DEFAULT_TAG_COLOR = {
  backgroundColor: "#E9ECEF",
  color: "#495057",
};

const TagsModel = ({ tags }: TagsProps) => {
  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, marginTop: 1 }}>
      {tags?.map((tag) => {
        const chipColor = TAG_COLORS[tag] || DEFAULT_TAG_COLOR;

        return (
          <Chip
            key={tag}
            label={tag}
            size="small"
            sx={{
              backgroundColor: chipColor.backgroundColor,
              color: chipColor.color,
            }}
          />
        );
      })}
    </Box>
  );
};

export default TagsModel;
