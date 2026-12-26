import React from "react";
import { Person } from "@mui/icons-material";
import AccountMenuCard from "./AccountMenuCard";

function ProfileCard({ onClick }) {
  return (
    <AccountMenuCard
      icon={Person}
      title="Profile"
      description="Manage your personal details and account settings"
      onClick={onClick}
    />
  );
}

export default React.memo(ProfileCard);
