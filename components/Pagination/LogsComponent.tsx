"use client";
import { useState } from "react";
import { Box, Typography, TextField, Chip } from "@mui/material";
import SkeletonLoader from "@/components/UI/PaginationUI/SkeletonLoader";
import { fetchPagination } from "@/services/Api/paginationApi";
import { useQuery } from "@tanstack/react-query";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import TagsModel from "@/components/UI/PaginationUI/TagsModel";
import LogMessage from "@/components/UI/PaginationUI/LogMessage";
import LogLevel from "@/components/UI/PaginationUI/LogLevel";
import LogStatus from "@/components/UI/PaginationUI/LogStatus";
import LogDuration from "../UI/PaginationUI/LogDuration";
import LogTimeStamp from "../UI/PaginationUI/LogTimeStamp";
import LogUser from "../UI/PaginationUI/LogUser";
import LogModule from "../UI/PaginationUI/LogModule";
import LogIpAddress from "../UI/PaginationUI/LogIpAddress";
import LogPriority from "../UI/PaginationUI/LogPriority";
import AffectedRecords from "../UI/PaginationUI/AffectedRecords";
import LogDetailsModal from "../UI/PaginationUI/LogDetailsModel";
import UserIndicators from "../UI/PaginationUI/UserIndicators";
const LogsComponent = () => {
  const [searchLog, setSearchLog] = useState("");
  const [open, setOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState<any>(null);
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["logs"],
    queryFn: fetchPagination,
    refetchOnWindowFocus: false,
    staleTime: 5000,
  });

  if (isLoading)
    return (
      <Box
        sx={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <SkeletonLoader />
      </Box>
    );

  // Error

  if (isError)
    return (
      <Typography
        sx={{
          color: "error.main",
          textAlign: "center",
          mt: 5,
        }}
      >
        {error.message}
      </Typography>
    );

  const maxDuration = Math.max(...data?.map((log: any) => log.durationMs));
  console.log("Max Duration:", maxDuration);

  const filterDataLog = data?.filter((item: any) =>
    item?.logMessage?.toLowerCase()?.includes(searchLog.toLowerCase()),
  );

  const columns: GridColDef[] = [
    {
      field: "logLevel",
      headerName: "Log Level",
      width: 130,
      renderCell: (params) => {
        return <LogLevel log={params.row.logLevel} />;
      },
    },

    {
      field: "logMessage",
      headerName: "Log Message",
      width: 1200,
      renderCell: (params) => {
        return <LogMessage message={params.row.logMessage} />;
      },
    },
    {
      field: "timestamp",
      headerName: "Time Stamp",
      width: 250,
      renderCell: (params) => {
        return <LogTimeStamp timestamp={params.row.timestamp} />;
      },
    },

    {
      field: "ipAddress",
      headerName: "IP Address",
      width: 200,
      renderCell: (params) => {
        return (
          <LogIpAddress
            ipAddress={params.row.ipAddress}
            location={params.row.location}
            countryCode={params.row.countryCode}
          />
        );
      },
    },

    {
      field: "status",
      headerName: "Status",
      width: 150,
      renderCell: (params) => {
        return <LogStatus status={params.row.status} />;
      },
    },
    {
      field: "tags",
      headerName: "Tags",
      width: 280,
      renderCell: (params) => {
        return <TagsModel tags={params.row.tags} />;
      },
    },
    {
      field: "user",
      headerName: "User",
      width: 250,
      renderCell: (params) => {
        return (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <LogUser
              user={params.row.user}
              role={params.row.role}
              avatarColor={params.row.avatarColor}
            />
            <UserIndicators
              isResolved={params.row.isResolved}
              isNew={params.row.isNew}
              isPinned={params.row.isPinned}
            />
          </Box>
        );
      },
    },
    {
      field: "durationMs",
      headerName: "Duration",
      width: 190,
      renderCell: (params) => {
        return (
          <LogDuration
            duration={params.row.durationMs}
            maxDuration={maxDuration}
          />
        );
      },
    },
    {
      field: "module",
      headerName: "Module",
      width: 130,
      renderCell: (params) => {
        return <LogModule module={params.row.module} />;
      },
    },

    {
      field: "priority",
      headerName: "Priority",
      width: 120,
      renderCell: (params) => {
        return <LogPriority priority={params.row.priority} />;
      },
    },

    {
      field: "affectedRecords",
      headerName: "Affected Records",
      width: 150,
      renderCell: (params) => {
        return <AffectedRecords count={params.row.affectedRecords} />;
      },
    },
  ];
  const logLevelCounts =
    data?.reduce((calc: any, row: any) => {
      calc[row.logLevel] = (calc[row.logLevel] || 0) + 1;
      return calc;
    }, {}) || {};

  const statusCounts =
    data?.reduce((calc: any, row: any) => {
      calc[row.status] = (calc[row.status] || 0) + 1;
      return calc;
    }, {}) || {};

  return (
    <div style={{ height: "80vh", width: "100%", marginTop: "10px" }}>
      <TextField
        label="Search Logs"
        variant="outlined"
        placeholder="searchLog....."
        fullWidth
        value={searchLog}
        onChange={(e) => setSearchLog(e.target.value)}
        sx={{ mb: 2 }}
      />
      <Box sx={{ display: "flex", gap: 2, mb: 2, flexWrap: "wrap" }}>
        {Object.entries(statusCounts).map(([status, count]: any) => (
          <Chip
            key={status}
            label={`${status}: ${count}`}
            variant="outlined"
            sx={{ fontWeight: 700 }}
          />
        ))}
      </Box>
      <Box sx={{ display: "flex", gap: 2, mb: 2, flexWrap: "wrap" }}>
        {Object.entries(logLevelCounts).map(([level, count]: any) => (
          <Chip
            key={level}
            label={`${level}: ${count}`}
            variant="outlined"
            sx={{ fontWeight: 700 }}
          />
        ))}
      </Box>

      <DataGrid
        rows={filterDataLog}
        columns={columns}
        getRowId={(row) => row.id}
        showToolbar
        onRowClick={(params) => {
          setSelectedRow(params.row);
          setOpen(true);
        }}
        getRowClassName={(params) => {
          const stripe =
            params.indexRelativeToCurrentPage % 2 === 0
              ? "row-even"
              : "row-odd";

          const isNew = params.row.isNew ? "new-log-row" : "";

          const highpriority =
            params.row.priority >= 4 ? "high-priority-row" : "";
          const isPinned = params.row.isPinned ? "pinned-row" : "";

          return `${stripe} ${isNew} ${highpriority} ${isPinned} `;
        }}
        rowSelection={false}
        disableColumnSorting
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: 10,
            },
          },
        }}
        pageSizeOptions={[5, 10, 20]}
        sx={{
          // striped rows header
          "& .MuiDataGrid-columnHeaders": {
            position: "sticky",
            top: 0,
            backgroundColor: "#cbcfc1",
            zIndex: 2,
          },
          ".MuiDataGrid-cell:focus": {
            outline: "none",
          },

          "& .new-log-row": {
            backgroundColor: "#FFF8E1",
          },
          "& .new-log-row:hover": {
            backgroundColor: "#a98e3b",
          },

          "& .row-even": {
            backgroundColor: "#e8f7c8",
          },
          "& .row-odd": {
            backgroundColor: "#f5caca",
          },
          "& .high-priority-row": {
            fontWeight: 700,
          },
          "& .pinned-row": {
            borderLeft: "5px solid #1976d2",
            backgroundColor: "#f4f8ff",
            boxShadow: "inset 0 0 0 1px #1976d226",
          },

          "& .pinned-row:hover": {
            backgroundColor: "#eaf3ff",
            boxShadow: "inset 0 0 0 1px #1976d240",
          },
        }}
      />
      {selectedRow && (
        <LogDetailsModal
          open={open}
          onClose={() => setOpen(false)}
          data={selectedRow}
        />
      )}
    </div>
  );
};
export default LogsComponent;
