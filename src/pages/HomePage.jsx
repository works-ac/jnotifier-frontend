import React, { useEffect, useMemo, useRef, useState } from "react";
import { UAParser } from "ua-parser-js";
import JobListingCard from "../views/JobListingCard";
import useHome from "../hooks/useHome";
import AppAlert from "../components/AppAlert";
import CircluarProgressLoader from "../components/CircluarProgressLoader";
import { postView } from "../services/PublicService";
import {
  Box,
  Button,
  Collapse,
  Container,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import {
  AccountBalance,
  SkipNext,
  SkipPrevious,
  Work,
} from "@mui/icons-material";
import NoJobFoundImage from "../assets/notfound.jpg";
import ListFilters from "../components/core/ListFilters";
import useSEO from "../hooks/useSEO";
import WhatsAppPromotion from "../components/core/WhatsAppPromotion";

function HomePage() {
  useSEO({
    title: "Job Notifier | Latest Government & Private Jobs Alerts",
    description:
      "Job Notifier is your trusted job search platform for the latest government jobs, private jobs, Sarkari Naukri alerts, freelance opportunities, recruitment notifications, syllabus, and vacancies across India.",
    keywords:
      "government jobs, private jobs, freelance jobs, job search, sarkari naukri, job notifier, employment news, recruitment alerts, latest vacancies, admit card, exam results",
    canonicalPath: "/",
  });

  const [activeTab, setActiveTab] = useState(0);
  const [showFilter, setShowFilter] = useState(false);
  const trackedFreelanceIdsRef = useRef(new Set());
  const clientInfo = useMemo(() => new UAParser().getResult(), []);

  const {
    alert,
    isLoading,
    jobs,
    paginationMetadata,
    isFilterMode,
    freelanceJobs,
    isFreelanceLoading,
    freelancePaginationMetadata,
    fetchAllFreelanceJobs,
    fetchNextFreelanceJob,
    fetchPreviousFreelanceJob,
    fetchAllJobsByCategory,
    fetchAllJobsByApplicationId,
    fetchNextJobByCategory,
    fetchPreviousJobByCategory,
    handleAlertOnClose,
    fetchNextJob,
    fetchPreviousJob,
    fetchAllJobs,
  } = useHome();

  const handleTabChange = (_event, newValue) => {
    setActiveTab(newValue);
    if (newValue === 1) {
      setShowFilter(false);
      fetchAllFreelanceJobs(0);
    }
  };

  useEffect(() => {
    if (activeTab !== 1 || !freelanceJobs.length) return;

    freelanceJobs.forEach((job) => {
      if (!job?.id || trackedFreelanceIdsRef.current.has(job.id)) return;
      trackedFreelanceIdsRef.current.add(job.id);

      postView({
        visitedPage: `${globalThis.location.origin}/freelance-jobs/${job.id}`,
        browserName: clientInfo.browser.name,
        browserVersion: clientInfo.browser.version,
        osName: clientInfo.os.name,
        deviceType: clientInfo.device.type,
        deviceVendor: clientInfo.device.vendor,
      }).catch(() => {
        // ignore view tracking errors silently
      });
    });
  }, [activeTab, freelanceJobs, clientInfo]);

  return (
    <>
      <AppAlert
        alert={alert}
        handleAlertOnClose={handleAlertOnClose}
        type={alert?.type}
      />

      <Box
        sx={{
          borderBottom: 1,
          borderColor: "divider",
          mb: 2,
          display: "flex",
        }}
      >
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          aria-label="Job category tabs"
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab
            icon={<AccountBalance fontSize="small" />}
            iconPosition="start"
            label="Government Jobs"
            sx={{ fontWeight: 700, textTransform: "none" }}
          />

          <Tab
            icon={<Work fontSize="small" />}
            iconPosition="start"
            label="Private and Freelance Jobs"
            sx={{ fontWeight: 700, textTransform: "none" }}
          />
        </Tabs>
      </Box>

      {activeTab === 0 && (
        <>
          {isLoading && (
            <CircluarProgressLoader
              text="We're fetching the latest jobs, please give us a moment..."
              takeHeight
            />
          )}

          {!isLoading && (
            <>
              <WhatsAppPromotion
                onFilterToggle={() => setShowFilter((prev) => !prev)}
                showFilter={showFilter}
                isFilterActive={isFilterMode}
              />

              <Collapse in={showFilter} unmountOnExit>
                <ListFilters
                  title="Filter your jobs by"
                  onReset={fetchAllJobs}
                  onSubmit={fetchAllJobsByCategory}
                  onClose={() => setShowFilter(false)}
                  onSearchById={fetchAllJobsByApplicationId}
                />
              </Collapse>

              {!!jobs.length && (
                <Box
                  component="div"
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center",
                  }}
                >
                  <Typography variant="caption">
                    Showing page no. {paginationMetadata.pageNo + 1} of{" "}
                    {paginationMetadata.totalPages}
                  </Typography>
                </Box>
              )}

              <Box
                component="div"
                sx={{
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Typography variant="caption">
                  Total {paginationMetadata.totalElements} active vacancies.
                </Typography>
              </Box>

              {!!jobs.length && (
                <Box
                  component="div"
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    my: 1,
                  }}
                >
                  <Button
                    variant="outlined"
                    disabled={paginationMetadata.pageNo === 0}
                    startIcon={<SkipPrevious fontSize="small" />}
                    onClick={
                      isFilterMode
                        ? fetchPreviousJobByCategory
                        : fetchPreviousJob
                    }
                  >
                    Previous
                  </Button>

                  <Button
                    variant="outlined"
                    disabled={paginationMetadata.last}
                    endIcon={<SkipNext fontSize="small" />}
                    onClick={
                      isFilterMode ? fetchNextJobByCategory : fetchNextJob
                    }
                  >
                    Next
                  </Button>
                </Box>
              )}

              {jobs.map((job) => (
                <JobListingCard
                  applicationId={job.applicationId}
                  applicationEndDate={job.applicationEndDate}
                  applicationStartDate={job.applicationStartDate}
                  shortDescription={job.shortDescription}
                  tags={job.tags}
                  title={job.title}
                  viewMoreLink={`/jobs/${job.applicationId}`}
                  advNo={job.advNo}
                  key={job.applicationId}
                  createdBy={job.createdBy}
                  createdAt={job.createdAt}
                  showViewMore
                />
              ))}

              {!!jobs.length && (
                <Box
                  component="div"
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Button
                    variant="outlined"
                    disabled={paginationMetadata.pageNo === 0}
                    startIcon={<SkipPrevious fontSize="small" />}
                    onClick={
                      isFilterMode
                        ? fetchPreviousJobByCategory
                        : fetchPreviousJob
                    }
                  >
                    Previous
                  </Button>

                  <Button
                    variant="outlined"
                    disabled={paginationMetadata.last}
                    endIcon={<SkipNext fontSize="small" />}
                    onClick={
                      isFilterMode ? fetchNextJobByCategory : fetchNextJob
                    }
                  >
                    Next
                  </Button>
                </Box>
              )}

              {!jobs.length && (
                <Container
                  maxWidth="lg"
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexDirection: "column",
                  }}
                >
                  <Box
                    component="img"
                    src={NoJobFoundImage}
                    alt="No active jobs found"
                    width="50%"
                    height="50%"
                    sx={{ borderRadius: 10, mb: 2 }}
                  />

                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    Sorry, currently no active job postings are available.
                  </Typography>
                </Container>
              )}
            </>
          )}
        </>
      )}

      {activeTab === 1 && (
        <>
          {isFreelanceLoading && (
            <CircluarProgressLoader
              text="We're fetching the latest freelance jobs, please give us a moment..."
              takeHeight
            />
          )}

          {!isFreelanceLoading && (
            <>
              <WhatsAppPromotion />

              {!!freelanceJobs.length && (
                <Box
                  component="div"
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center",
                  }}
                >
                  <Typography variant="caption">
                    Showing page no. {freelancePaginationMetadata.pageNo + 1} of{" "}
                    {freelancePaginationMetadata.totalPages}
                  </Typography>
                </Box>
              )}

              <Box
                component="div"
                sx={{
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Typography variant="caption">
                  Total {freelancePaginationMetadata.totalElements} active
                  freelance jobs.
                </Typography>
              </Box>

              {!!freelanceJobs.length && (
                <Box
                  component="div"
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    my: 1,
                  }}
                >
                  <Button
                    variant="outlined"
                    disabled={freelancePaginationMetadata.pageNo === 0}
                    startIcon={<SkipPrevious fontSize="small" />}
                    onClick={fetchPreviousFreelanceJob}
                  >
                    Previous
                  </Button>

                  <Button
                    variant="outlined"
                    disabled={freelancePaginationMetadata.last}
                    endIcon={<SkipNext fontSize="small" />}
                    onClick={fetchNextFreelanceJob}
                  >
                    Next
                  </Button>
                </Box>
              )}

              {freelanceJobs.map((job) => (
                <JobListingCard
                  key={job.id}
                  title={job.title}
                  shortDescription={job.description}
                  tags={job.tags}
                  createdBy={job.createdBy}
                  createdAt={job.createdAt}
                  showViewMore={false}
                />
              ))}

              {!!freelanceJobs.length && (
                <Box
                  component="div"
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Button
                    variant="outlined"
                    disabled={freelancePaginationMetadata.pageNo === 0}
                    startIcon={<SkipPrevious fontSize="small" />}
                    onClick={fetchPreviousFreelanceJob}
                  >
                    Previous
                  </Button>

                  <Button
                    variant="outlined"
                    disabled={freelancePaginationMetadata.last}
                    endIcon={<SkipNext fontSize="small" />}
                    onClick={fetchNextFreelanceJob}
                  >
                    Next
                  </Button>
                </Box>
              )}

              {!freelanceJobs.length && (
                <Container
                  maxWidth="lg"
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexDirection: "column",
                  }}
                >
                  <Box
                    component="img"
                    src={NoJobFoundImage}
                    alt="No active freelance jobs found"
                    width="50%"
                    height="50%"
                    sx={{ borderRadius: 10, mb: 2 }}
                  />

                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    Sorry, currently no active freelance job postings are
                    available.
                  </Typography>
                </Container>
              )}
            </>
          )}
        </>
      )}
    </>
  );
}

export default React.memo(HomePage);
