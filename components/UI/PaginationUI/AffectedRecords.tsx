"use client";

import CountUp from "react-countup";
type AffectedRecordsProps = {
  count: number;
};

const AffectedRecords = ({ count }: AffectedRecordsProps) => {
  return <CountUp end={count} duration={2} separator="," />;
};

export default AffectedRecords;
