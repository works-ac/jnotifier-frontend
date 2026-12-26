import React, { useCallback } from "react";
import {
  Box,
  Button,
  Container,
  Paper,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import { ErrorOutlineOutlined, Home, Refresh } from "@mui/icons-material";
import useAppCss from "../hooks/useAppCss";
import Heading from "../components/Heading";
import FlexBox from "../components/styled/FlexBox";
import useSEO from "../hooks/useSEO";

function ErrorPage({ resetErrorBoundary }) {
  useSEO({
    title: "Something Went Wrong | Job Notifier",
    noindex: true,
  });

  const theme = useTheme();
  const { GlobalPaperCss } = useAppCss();

  const handleReload = useCallback(
    (e) => {
      e.preventDefault();
      if (typeof resetErrorBoundary === "function") {
        resetErrorBoundary();
        return;
      }
      globalThis.location.reload();
    },
    [resetErrorBoundary],
  );

  const handleGoHome = useCallback((e) => {
    e.preventDefault();
    globalThis.location.href = "/";
  }, []);

  return (
    <Container maxWidth="md" sx={{ mx: "auto", my: 4 }}>
      <Paper variant="elevation" elevation={3} sx={GlobalPaperCss}>
        <Heading
          Icon={ErrorOutlineOutlined}
          color={theme.palette.error.main}
          iconColor={theme.palette.error.main}
          text="SOMETHING WENT WRONG"
        />

        <Box sx={{ textAlign: "center", py: 3, px: 2 }}>
          <ErrorOutlineOutlined
            sx={{
              fontSize: 72,
              color: theme.palette.error.main,
              mb: 1.5,
            }}
          />

          <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
            Oops! Something went wrong
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 560, mx: "auto" }}
          >
            We encountered an unexpected issue while loading this page. Please
            try again or return to the home page.
          </Typography>
        </Box>

        <FlexBox
          sx={{ my: 1, justifyContent: "flex-end", alignItems: "center" }}
        >
          <Stack direction="row" spacing={1.5}>
            <Button
              variant="outlined"
              size="small"
              startIcon={<Refresh fontSize="small" />}
              onClick={handleReload}
              type="button"
            >
              Try Again
            </Button>

            <Button
              variant="contained"
              size="small"
              startIcon={<Home fontSize="small" />}
              onClick={handleGoHome}
              type="button"
            >
              Go Home
            </Button>
          </Stack>
        </FlexBox>
      </Paper>
    </Container>
  );
}

export default React.memo(ErrorPage);
