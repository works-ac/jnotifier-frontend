import React from "react";
import { Feedback } from "@mui/icons-material";
import AccountMenuCard from "./AccountMenuCard";

function FeedbackCard({ onClick }) {
  return (
    <AccountMenuCard
      icon={Feedback}
      title="Feedback"
      description="Share your thoughts and suggestions with us"
      onClick={onClick}
    />
  );
}

export default React.memo(FeedbackCard);
