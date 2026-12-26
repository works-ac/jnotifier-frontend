import React from "react";
import { Card, CardContent, Typography, useTheme } from "@mui/material";

function AccountMenuCard({ icon: Icon, title, description, onClick }) {
  const theme = useTheme();

  return (
    <Card
      variant="elevation"
      elevation={4}
      sx={{
        cursor: "pointer",
        textAlign: "center",
        py: 4,
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: theme.shadows[8],
        },
        width: "100%",
        height: "100%",
      }}
      onClick={onClick}
    >
      <CardContent>
        <Icon
          sx={{
            fontSize: 80,
            color: theme.palette.primary.main,
            mb: 2,
          }}
        />

        <Typography variant="h5" color="primary" fontWeight="bold">
          {title}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default React.memo(AccountMenuCard);
