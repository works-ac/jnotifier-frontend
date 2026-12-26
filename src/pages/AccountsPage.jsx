import React, { useState } from "react";
import { Box, Button, Container, Grid, Paper } from "@mui/material";
import useAccounts from "../hooks/useAccounts";
import useAppCss from "../hooks/useAppCss";
import { useSelector } from "react-redux";
import CircluarProgressLoader from "../components/CircluarProgressLoader";
import { AppConstants } from "../app/AppConstants";
import Login from "../views/Login";
import { ArrowBack, Logout } from "@mui/icons-material";
import ConfirmationDialog from "../components/ConfirmationDialog";
import EditProfileDialog from "../components/EditProfileDialog";
import AppliedJobsList from "../components/AppliedJobsList";
import ProfileView from "../views/ProfileView";
import FeedbackView from "../views/FeedbackView";
import useSEO from "../hooks/useSEO";
import ProfileCard from "../components/cards/ProfileCard";
import AppliedJobsCard from "../components/cards/AppliedJobsCard";
import FeedbackCard from "../components/cards/FeedbackCard";

function AccountsPage() {
  useSEO({
    title: "My Account | Job Notifier",
    canonicalPath: "/account",
    noindex: true,
  });

  const [activeTab, setActiveTab] = useState(null);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const {
    alert,
    handleAlertOnClose,
    isLoading,
    isProfileLoading,
    profile,
    handleLogout,
    isLoggingOut,
    loadProfile,
  } = useAccounts();
  const { GlobalPaperCss } = useAppCss();
  const { userAuthStatus } = useSelector((state) => state.auth);

  if (isLoading)
    return (
      <CircluarProgressLoader
        text="We're checking your authentication status, please wait..."
        takeHeight
      />
    );

  if (
    userAuthStatus &&
    userAuthStatus.trim().toLowerCase() !== AppConstants.USER_AUTH_STATUS
  )
    return <Login />;

  return (
    <Container maxWidth="xl" sx={{ mx: "auto" }}>
      {activeTab === null && (
        <Grid container spacing={2} sx={{ mt: 4, justifyContent: "center" }}>
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            sx={{ display: "flex", justifyContent: "center" }}
          >
            <ProfileCard onClick={() => setActiveTab("profile")} />
          </Grid>

          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            sx={{ display: "flex", justifyContent: "center" }}
          >
            <AppliedJobsCard onClick={() => setActiveTab("applied-jobs")} />
          </Grid>

          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            sx={{ display: "flex", justifyContent: "center" }}
          >
            <FeedbackCard onClick={() => setActiveTab("feedback")} />
          </Grid>
        </Grid>
      )}

      {activeTab === "profile" && (
        <Box>
          <Button
            variant="outlined"
            onClick={() => setActiveTab(null)}
            startIcon={<ArrowBack fontSize="small" />}
            sx={{ mb: 2 }}
          >
            Back to Menu
          </Button>

          <Paper variant="elevation" elevation={4} sx={GlobalPaperCss}>
            <ProfileView
              profile={profile}
              isProfileLoading={isProfileLoading}
              alert={alert}
              handleAlertOnClose={handleAlertOnClose}
              setEditDialogOpen={setEditDialogOpen}
              setLogoutDialogOpen={setLogoutDialogOpen}
              isLoggingOut={isLoggingOut}
            />
          </Paper>
        </Box>
      )}

      {activeTab === "applied-jobs" && (
        <Box>
          <Button
            variant="outlined"
            onClick={() => setActiveTab(null)}
            startIcon={<ArrowBack fontSize="small" />}
            sx={{ mb: 2 }}
          >
            Back to Menu
          </Button>

          <Paper variant="elevation" elevation={4} sx={GlobalPaperCss}>
            <AppliedJobsList />
          </Paper>
        </Box>
      )}

      {activeTab === "feedback" && (
        <Box>
          <Button
            variant="outlined"
            onClick={() => setActiveTab(null)}
            startIcon={<ArrowBack fontSize="small" />}
            sx={{ mb: 2 }}
          >
            Back to Menu
          </Button>

          <Paper variant="elevation" elevation={4} sx={GlobalPaperCss}>
            <FeedbackView />
          </Paper>
        </Box>
      )}

      <ConfirmationDialog
        open={logoutDialogOpen}
        heading="Confirm Logout"
        Icon={Logout}
        text="Are you sure you want to logout?"
        isLoading={isLoggingOut}
        onSuccess={() => {
          setLogoutDialogOpen(false);
          handleLogout();
        }}
        onCancel={() => setLogoutDialogOpen(false)}
      />

      <EditProfileDialog
        open={editDialogOpen}
        onClose={() => setEditDialogOpen(false)}
        profile={profile}
        onProfileUpdated={() => {
          setEditDialogOpen(false);
          loadProfile();
        }}
      />
    </Container>
  );
}

export default React.memo(AccountsPage);
