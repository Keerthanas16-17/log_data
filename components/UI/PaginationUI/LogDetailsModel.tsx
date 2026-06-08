"use client";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  Typography,
  Box,
  Divider,
} from "@mui/material";

import LogTimeStamp from "./LogTimeStamp";
import LogPriority from "./LogPriority";
import LogDuration from "./LogDuration";
import LogModule from "./LogModule";
import AffectedRecords from "./AffectedRecords";
import TagsModel from "./TagsModel";
import { Avatar } from "@mui/material";
import ReactCountryFlag from "react-country-flag";
import LinearProgress from "@mui/material/LinearProgress";
const LogDetailsModal = ({ open, onClose, data }: any) => {
  if (!data) return null;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="h6">Log Details</Typography>

          <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
            {/*  title */}
            <Box
              sx={{
                borderRadius: 2,
                backgroundColor: "#e7f2d2",
                color: "#ccda2b",
              }}
            >
              {data.logLevel}
            </Box>
            <Box
              sx={{
                borderRadius: 2,
                backgroundColor: "#edddc2",
                color: "#e26522",
              }}
            >
              {data.status}
            </Box>
          </Box>
        </Box>
      </DialogTitle>

      <Divider />

      <DialogContent sx={{ py: 2 }}>
        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <Avatar
            sx={{
              bgcolor: "#40658b",
              width: 48,
              height: 48,
              fontWeight: 700,
            }}
          >
            {data?.user?.charAt(0)?.toUpperCase()}
          </Avatar>
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              {data?.user}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {data?.role}
            </Typography>
          </Box>
        </Box>
        <Box sx={{ mt: 4 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
            Time
          </Typography>

          <LogTimeStamp timestamp={data.timestamp} />

          <Divider sx={{ my: 2 }} />

          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
              IP Address
            </Typography>

            <Typography variant="body2">{data.ipAddress}</Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <ReactCountryFlag
                countryCode={data.countryCode}
                svg
                style={{
                  width: "1.4em",
                  height: "1.4em",
                }}
              />
              <Typography variant="body2">{data.location}</Typography>
            </Box>
          </Box>

          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
              Message
            </Typography>

            <Typography variant="body2">{data.logMessage}</Typography>
          </Box>
          <Divider sx={{ my: 2 }} />

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
              Module
            </Typography>
            <LogModule module={data.module} />
          </Box>
          <Divider sx={{ my: 2 }} />

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mb: 2 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
              Tags
            </Typography>

            <TagsModel tags={data.tags} />
          </Box>

          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
              Priority
            </Typography>

            <LogPriority priority={data.priority} />
          </Box>
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
              Affected Records
            </Typography>

            <AffectedRecords count={data.affectedRecords} />
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default LogDetailsModal;
