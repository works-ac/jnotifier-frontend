import { InfoOutlineRounded, Visibility } from "@mui/icons-material";
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import PropTypes from "prop-types";
import React from "react";
import Markdown from "react-markdown";
import FlexBox from "../components/styled/FlexBox";
import dayjs from "dayjs";

function JobListingCard({
  applicationId,
  title,
  applicationStartDate,
  applicationEndDate,
  tags,
  shortDescription,
  viewMoreLink,
  advNo,
  createdBy,
  createdAt,
  showViewMore = true,
}) {
  const theme = useTheme();
  const md = theme.breakpoints.values.md;

  const tagItems =
    typeof tags === "string"
      ? tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : Array.isArray(tags)
        ? tags.map((t) => String(t).trim()).filter(Boolean)
        : [];

  return (
    <Box
      component="div"
      sx={{ minHeight: "223px", maxWidth: `${md}px`, mx: "auto", mb: 2 }}
    >
      <Card variant="elevation" elevation={4}>
        <CardContent>
          <Typography variant="h4" sx={{ fontWeight: 700 }} color="primary">
            {title}
          </Typography>

          {(advNo || applicationId) && (
            <Stack direction="column" sx={{ mb: 1 }}>
              {advNo && (
                <Typography variant="caption" color="secondary">
                  Advertisement No: {advNo}
                </Typography>
              )}

              {applicationId && (
                <Typography variant="caption" color="secondary">
                  Application ID: {applicationId}
                </Typography>
              )}
            </Stack>
          )}

          {tagItems.length > 0 && (
            <Box component="div" sx={{ display: "flex", flexWrap: "wrap" }}>
              {tagItems.map((tag) => (
                <Chip
                  label={tag}
                  key={tag}
                  sx={{
                    mr: 1,
                    mb: 1,
                    borderRadius: "8px",
                  }}
                  color="success"
                  icon={<InfoOutlineRounded fontSize="small" />}
                />
              ))}
            </Box>
          )}

          {(applicationStartDate || applicationEndDate) && (
            <Box
              component="div"
              sx={{
                display: "flex",
                columnGap: 1,
                flexWrap: "wrap",
                my: 1,
                flexDirection: "column",
              }}
            >
              {applicationStartDate && (
                <Typography variant="body2">
                  Application Start Date: {applicationStartDate}
                </Typography>
              )}
              {applicationEndDate && (
                <Typography variant="body2">
                  Application End Date: {applicationEndDate}
                </Typography>
              )}
            </Box>
          )}

          <FlexBox sx={{ flexDirection: "column", alignItems: "flex-end" }}>
            {createdBy && (
              <Typography variant="caption" color="secondary">
                Posted By: {createdBy}
              </Typography>
            )}

            {createdAt && (
              <Typography variant="caption" color="secondary">
                Posted On: {dayjs(createdAt).format("DD/MM/YYYY")}
              </Typography>
            )}
          </FlexBox>

          <Divider />

          <Box sx={{ textAlign: "justify", p: 1 }}>
            <Typography
              variant="body1"
              sx={{
                my: 1,
                py: 1,
                textTransform: "uppercase",
                fontWeight: 700,
                textDecoration: "underline",
                textUnderlineOffset: 4,
              }}
            >
              Description
            </Typography>

            <Markdown>{shortDescription}</Markdown>
          </Box>
        </CardContent>

        {showViewMore && viewMoreLink && (
          <CardActionArea
            sx={{ display: "flex", justifyContent: "flex-end", p: 0.5 }}
          >
            <Button
              variant="contained"
              startIcon={<Visibility fontSize="small" />}
              href={viewMoreLink}
              target="_blank"
            >
              View
            </Button>
          </CardActionArea>
        )}
      </Card>
    </Box>
  );
}

JobListingCard.propTypes = {
  applicationId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  title: PropTypes.string.isRequired,
  applicationStartDate: PropTypes.string,
  applicationEndDate: PropTypes.string,
  tags: PropTypes.oneOfType([PropTypes.string, PropTypes.array]),
  shortDescription: PropTypes.string,
  viewMoreLink: PropTypes.string,
  advNo: PropTypes.string,
  createdBy: PropTypes.string,
  createdAt: PropTypes.string,
  showViewMore: PropTypes.bool,
};

export default React.memo(JobListingCard);
