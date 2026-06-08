import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";

export default function SkeletonLoader() {
  return (
    <Stack spacing={1}>
      <Skeleton variant="text" sx={{ fontSize: "90px" }} />
      <Skeleton variant="rounded" width={210} height={60} />
    </Stack>
  );
}
