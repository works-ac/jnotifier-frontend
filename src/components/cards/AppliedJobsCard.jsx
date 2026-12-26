import React from "react";
import { Work } from "@mui/icons-material";
import AccountMenuCard from "./AccountMenuCard";

function AppliedJobsCard({ onClick }) {
  return (
    <AccountMenuCard
      icon={Work}
      title="Applied Jobs"
      description="View all the job vacancies you have applied for"
      onClick={onClick}
    />
  );
}

export default React.memo(AppliedJobsCard);
