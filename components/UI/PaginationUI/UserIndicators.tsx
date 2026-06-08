import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PushPinIcon from "@mui/icons-material/PushPin";
import { Box } from "@mui/material";
import NewIndicator from "./NewIndicator";

type Props = {
  isResolved: boolean;
  isNew: boolean;
  isPinned: boolean;
};

const UserIndicators = ({
  isResolved,
  isNew,
  isPinned,
}: Props) => {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
      {isPinned && <PushPinIcon color="error" fontSize="small" />}

      {isResolved && (
        <CheckCircleIcon color="success" fontSize="small" />
      )}

      {isNew && <NewIndicator />}
    </Box>
  );
};

export default UserIndicators;