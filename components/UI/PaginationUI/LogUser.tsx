"use client";
import { Avatar, Box, Tooltip } from "@mui/material";
import SmartToyIcon from "@mui/icons-material/SmartToy";

type LogUserProps = {
  user: string;
  role: string;
  avatarColor: string;
};


const isSystemUser = (user: string) => {
  const systemUsers = ["System", "Monitoring Bot", "DevOps Agent"];
  return systemUsers.includes(user);
};

const LogUser = ({ user, avatarColor, role }: LogUserProps) => {
  const firstLetter = user.charAt(0).toUpperCase();
  const system = isSystemUser(user);

  return (
    <Tooltip title={role}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        {system && <SmartToyIcon />}

        
        <Avatar sx={{ bgcolor: avatarColor, width: 32, height: 32 }}>
          {firstLetter}
        </Avatar>
        <span>{user}</span>
      </Box>
    </Tooltip>
  );
};

export default LogUser;
