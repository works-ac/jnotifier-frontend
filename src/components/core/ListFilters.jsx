import PropTypes from "prop-types";
import React, { useCallback, useMemo } from "react";
import {
  Autocomplete,
  Box,
  Button,
  Container,
  Divider,
  IconButton,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import useListFilters from "../../hooks/core/useListFilters";
import AppAlert from "../AppAlert";
import { Close, FilterAlt, Restore, Search } from "@mui/icons-material";

function ListFilters({
  onSubmit,
  onReset,
  onClose,
  onSearchById,
  title = "Filter your jobs by",
}) {
  const {
    alert,
    category,
    applicationId,
    isLoading,
    jobCategories,
    setCategory,
    setApplicationId,
    handleCategoryOnChange,
    handleAlertOnClose,
  } = useListFilters();

  const selectedOption = useMemo(() => {
    if (!category) return null;
    return (
      jobCategories.find((opt) => opt.label === category) || { label: category }
    );
  }, [category, jobCategories]);

  const handleReset = useCallback(() => {
    setCategory("");
    setApplicationId("");
    onReset();
  }, [setCategory, setApplicationId, onReset]);

  const handleApply = useCallback(() => {
    const trimmedAppId = applicationId.trim();
    if (!category && !trimmedAppId) return;
    onSubmit(category, trimmedAppId);
  }, [category, applicationId, onSubmit]);

  if (isLoading) return null;

  if (typeof onReset !== "function" || typeof onSubmit !== "function") {
    return null;
  }

  const hasAnyFilter = Boolean(category) || Boolean(applicationId.trim());

  return (
    <Container maxWidth="lg" sx={{ mx: "auto" }}>
      <Paper
        component="div"
        elevation={0}
        sx={(theme) => ({
          my: 2,
          p: { xs: 2, sm: 2.5 },
          borderRadius: "14px",
          border: `1px solid ${theme.palette.secondary.A200}`,
          background: "linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)",
          boxShadow: "0 4px 16px -2px rgba(15, 23, 42, 0.06)",
          transition: "all 0.3s ease",
        })}
      >
        <AppAlert
          alert={alert}
          handleAlertOnClose={handleAlertOnClose}
          type={alert?.type}
        />

        {onClose && (
          <Stack
            direction="row"
            spacing={1}
            sx={{ justifyContent: "flex-end" }}
          >
            <IconButton
              size="small"
              onClick={onClose}
              aria-label="Close filter"
              sx={(theme) => ({
                color: theme.palette.error.main,
                "&:hover": {
                  color: "white",
                  backgroundColor: theme.palette.error.main,
                },
              })}
            >
              <Close fontSize="small" />
            </IconButton>
          </Stack>
        )}

        {/* Parent heading */}
        <Stack
          direction="row"
          sx={{
            mb: 2,
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={(theme) => ({
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 36,
                height: 36,
                borderRadius: "10px",
                backgroundColor: "rgba(0, 0, 128, 0.08)",
                color: theme.palette.primary.main,
              })}
            >
              <FilterAlt fontSize="small" />
            </Box>

            <Box>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: 700, lineHeight: 1.2, color: "text.primary" }}
              >
                {title}
              </Typography>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                Use one or more filters below to narrow down your results
              </Typography>
            </Box>
          </Stack>
        </Stack>

        {/* Sub-heading 1: Category */}
        <Box sx={{ mb: 2 }}>
          <Typography
            variant="body1"
            sx={{ fontWeight: 600, mb: 1, color: "text.primary" }}
          >
            Category
          </Typography>
          <Autocomplete
            disablePortal
            options={jobCategories}
            getOptionLabel={(option) =>
              typeof option === "string" ? option : option?.label || ""
            }
            isOptionEqualToValue={(option, value) =>
              option?.label ===
              (typeof value === "string" ? value : value?.label)
            }
            value={selectedOption}
            onChange={handleCategoryOnChange}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Choose a category"
                placeholder="Search or select category..."
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                    backgroundColor: "#ffffff",
                  },
                }}
              />
            )}
            fullWidth
          />
        </Box>

        {typeof onSearchById === "function" && (
          <Divider sx={{ my: 1 }}>
            <Typography
              variant="body2"
              sx={{ fontWeight: 600, color: "text.secondary" }}
            >
              AND
            </Typography>
          </Divider>
        )}

        {/* Sub-heading 2: Application ID */}
        {typeof onSearchById === "function" && (
          <Box sx={{ mb: 2 }}>
            <Typography
              variant="body1"
              sx={{ fontWeight: 600, mb: 1, color: "text.primary" }}
            >
              Application ID
            </Typography>

            <TextField
              placeholder="Enter Application ID (e.g. 123)"
              value={applicationId}
              onChange={(e) => setApplicationId(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleApply();
                }
              }}
              type="text"
              size="small"
              fullWidth
              slotProps={{
                htmlInput: { maxLength: 100 },
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search fontSize="small" color="action" />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  backgroundColor: "#ffffff",
                },
              }}
            />
          </Box>
        )}

        <Divider sx={{ my: 2 }} />

        {/* Global Apply & Reset buttons */}
        <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1.5 }}>
          <Button
            variant="outlined"
            color="error"
            size="small"
            startIcon={<Restore fontSize="small" />}
            onClick={handleReset}
            disabled={isLoading}
            sx={{
              borderRadius: "10px",
              py: 1,
              px: 2.5,
              fontWeight: 600,
            }}
          >
            Reset
          </Button>

          <Button
            variant="contained"
            color="primary"
            size="small"
            startIcon={<FilterAlt fontSize="small" />}
            onClick={handleApply}
            disabled={isLoading || !hasAnyFilter}
            sx={{
              borderRadius: "10px",
              py: 1,
              px: 2.5,
              fontWeight: 600,
              boxShadow: "none",
              "&:hover": {
                boxShadow: "0 2px 8px rgba(0, 0, 128, 0.25)",
              },
            }}
          >
            Apply
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}

ListFilters.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
  onClose: PropTypes.func,
  onSearchById: PropTypes.func,
  title: PropTypes.string,
};

export default React.memo(ListFilters);
