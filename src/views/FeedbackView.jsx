import React, { useCallback, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Divider,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import { Feedback as FeedbackIcon, Send } from "@mui/icons-material";
import AppAlert from "../components/AppAlert";
import Heading from "../components/Heading";
import { submitFeedback } from "../services/FeedbackService";

const MIN_FEEDBACK_LENGTH = 15;
const MAX_FEEDBACK_LENGTH = 512;
const FEEDBACK_REGEX = /^[A-Za-z0-9\s().,/_#$₹@'"+*\-]+$/;

function FeedbackView() {
  const theme = useTheme();
  const [message, setMessage] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [alert, setAlert] = useState(null);

  const handleChange = useCallback((e) => {
    const val = e.target.value;
    setMessage(val);
    setFieldError("");
  }, []);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setAlert(null);

      const trimmed = message.trim();
      if (!trimmed) {
        setFieldError("Feedback is required.");
        return;
      }
      if (trimmed.length < MIN_FEEDBACK_LENGTH) {
        setFieldError(
          `Feedback must be at least ${MIN_FEEDBACK_LENGTH} characters long.`,
        );
        return;
      }
      if (trimmed.length > MAX_FEEDBACK_LENGTH) {
        setFieldError(
          `Feedback cannot exceed ${MAX_FEEDBACK_LENGTH} characters.`,
        );
        return;
      }
      if (!FEEDBACK_REGEX.test(trimmed)) {
        setFieldError(
          "Only letters, numbers, spaces, and () . , / - _ # $ ₹ @ ' \" + * are allowed.",
        );
        return;
      }

      setIsSubmitting(true);
      try {
        const res = await submitFeedback({ message: trimmed });
        setAlert({
          isOpen: true,
          type: "success",
          message: res?.data?.data?.message || "Thank you for your feedback!",
        });
        setMessage("");
        setFieldError("");
      } catch (err) {
        setAlert({
          isOpen: true,
          type: "error",
          message:
            err?.response?.data?.error?.message ||
            err?.response?.data?.message ||
            "Failed to submit feedback. Please try again.",
        });
      } finally {
        setIsSubmitting(false);
      }
    },
    [message],
  );

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Heading
        Icon={FeedbackIcon}
        color={theme.palette.primary.main}
        iconColor={theme.palette.warning.main}
        text="Share Feedback"
      />

      <Divider sx={{ mb: 2 }} />

      <AppAlert
        alert={alert}
        handleAlertOnClose={() => setAlert(null)}
        type={alert?.type}
      />

      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        We value your feedback. Share your suggestions, issues, or experience
        below.
      </Typography>

      <TextField
        label="Your Feedback"
        placeholder="Write your feedback here..."
        value={message}
        onChange={handleChange}
        multiline
        fullWidth
        required
        disabled={isSubmitting}
        error={Boolean(fieldError)}
        helperText={
          fieldError || `${message.length}/${MAX_FEEDBACK_LENGTH} characters`
        }
        slotProps={{
          htmlInput: { maxLength: MAX_FEEDBACK_LENGTH },
        }}
        sx={{ mb: 2 }}
      />

      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={isSubmitting || !message.trim()}
          startIcon={
            isSubmitting ? (
              <CircularProgress size={16} color="inherit" />
            ) : (
              <Send fontSize="small" />
            )
          }
        >
          {isSubmitting ? "Submitting..." : "Submit Feedback"}
        </Button>
      </Box>
    </Box>
  );
}

export default React.memo(FeedbackView);
