"use client";

import React, { useState } from "react";
import { Link } from "@mui/material";

type LogMessageProps = {
  message: string;
};

export default function LogMessage({ message }: LogMessageProps) {
  const [showMore, setShowMore] = useState(false);
  const shortMessage =
    message?.length > 100 ? message.substring(0, 100) + "..." : message;

  return (
    <span>
      {showMore ? message : shortMessage}

      {message.length > 100 && (
        <Link
          sx={{ marginLeft: 1, cursor: "pointer" }}
          component="button"
          variant="body2"
          onClick={() => setShowMore(!showMore)}
        >
          {showMore ? "Show Less" : "Show More"}
        </Link>
      )}
    </span>
  );
}
