import { useCallback, useEffect, useState } from "react";
import {
  getFreelanceJobs,
  getJobById,
  getJobs,
  getJobsByCategory,
} from "../services/HomeServices";
import useAppAlert from "./useAppAlert";
import { JobListings } from "../data/HomePageData";
import { JobDetails } from "../data/JobDetailsPageData";
import { AppPaginationMetadata } from "../data/PaginationMetadata";

function useHome() {
  const [isLoading, setIsLoading] = useState(false);
  const [jobs, setJobs] = useState(JobListings);
  const [isFreelanceLoading, setIsFreelanceLoading] = useState(false);
  const [freelanceJobs, setFreelanceJobs] = useState([]);
  const [freelancePaginationMetadata, setFreelancePaginationMetadata] =
    useState(AppPaginationMetadata);
  const [freelancePagination, setFreelancePagination] = useState({
    page: 0,
    size: 10,
  });
  const [isJobDetailsLoading, setIsJobDetailsLoading] = useState(false);
  const [paginationMetadata, setPaginationMetadata] = useState(
    AppPaginationMetadata,
  );
  const [pagination, setPagination] = useState({ page: 0, size: 10 });
  const [jobDetails, setJobDetails] = useState(JobDetails);
  const { alert, handleAlertOnClose, reset, showErrorMsg } = useAppAlert();
  const [isFilterMode, setIsFilterMode] = useState(false);
  const [category, setCategory] = useState();

  const fetchAllJobs = useCallback(async function () {
    setIsLoading(true);
    reset();

    try {
      const response = await getJobs();
      const content = response.data?.data?.content || [];
      const pagination = {
        pageNo: response.data?.data?.pageNo ?? -1,
        totalPages: response.data?.data?.totalPages ?? -1,
        last: response.data?.data?.last ?? true,
        totalElements: response.data?.data?.totalElements ?? -1,
      };

      setJobs(content);
      setPaginationMetadata(pagination);
      setIsFilterMode(false);
    } catch (error) {
      showErrorMsg(error);
      setJobs([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchAllFreelanceJobs = useCallback(async function (pageOverride = 0) {
    setIsFreelanceLoading(true);
    reset();

    try {
      const response = await getFreelanceJobs({ page: pageOverride, size: 10 });
      const content = response.data?.data?.content || [];
      const paginationData = {
        pageNo: response.data?.data?.pageNo ?? 0,
        totalPages: response.data?.data?.totalPages ?? 0,
        last: response.data?.data?.last ?? true,
        totalElements: response.data?.data?.totalElements ?? 0,
      };

      setFreelanceJobs(content);
      setFreelancePagination({ page: pageOverride, size: 10 });
      setFreelancePaginationMetadata(paginationData);
    } catch (error) {
      showErrorMsg(error);
      setFreelanceJobs([]);
    } finally {
      setIsFreelanceLoading(false);
    }
  }, []);

  const fetchNextFreelanceJob = useCallback(
    async function () {
      await fetchAllFreelanceJobs(freelancePagination.page + 1);
    },
    [freelancePagination.page, fetchAllFreelanceJobs],
  );

  const fetchPreviousFreelanceJob = useCallback(
    async function () {
      await fetchAllFreelanceJobs(Math.max(0, freelancePagination.page - 1));
    },
    [freelancePagination.page, fetchAllFreelanceJobs],
  );

  const fetchAllJobsByCategory = useCallback(async function (
    category,
    applicationId = "",
  ) {
    const trimmedAppId = applicationId?.toString().trim() || "";
    if (!category && !trimmedAppId) return;
    if (trimmedAppId.length > 100) {
      showErrorMsg(new Error("Application ID cannot exceed 100 characters."));
      return;
    }

    setIsLoading(true);
    reset();

    try {
      const payload = {
        page: 0,
        size: 10,
        ...(category ? { search: category } : {}),
        ...(trimmedAppId ? { applicationId: trimmedAppId } : {}),
      };
      const response = await getJobsByCategory(payload);
      const content = response.data?.data?.content || [];
      const pagination = {
        pageNo: response.data?.data?.pageNo ?? -1,
        totalPages: response.data?.data?.totalPages ?? -1,
        last: response.data?.data?.last ?? true,
        totalElements: response.data?.data?.totalElements ?? -1,
      };

      setJobs(content);
      setCategory(category);
      setPaginationMetadata(pagination);
      setIsFilterMode(true);
    } catch (error) {
      showErrorMsg(error);
      setJobs([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchAllJobsByApplicationId = useCallback(
    async function (categoryOrAppId, maybeAppId) {
      const hasTwoArgs = maybeAppId !== undefined;
      const selectedCategory = hasTwoArgs ? categoryOrAppId : "";
      const rawAppId = hasTwoArgs ? maybeAppId : categoryOrAppId;
      await fetchAllJobsByCategory(selectedCategory, rawAppId);
    },
    [fetchAllJobsByCategory],
  );

  const fetchNextJob = useCallback(
    async function () {
      setIsLoading(true);
      reset();

      const payload = {
        page: pagination.page + 1,
        size: 10,
      };

      try {
        const response = await getJobs(payload);
        const content = response.data?.data?.content || [];
        const paginationData = {
          pageNo: response.data?.data?.pageNo ?? -1,
          totalPages: response.data?.data?.totalPages ?? -1,
          last: response.data?.data?.last ?? true,
          totalElements: response.data?.data?.totalElements ?? -1,
        };

        setJobs(content);
        setPagination((prev) => ({ ...prev, page: prev.page + 1 }));
        setPaginationMetadata(paginationData);
      } catch (error) {
        showErrorMsg(error);
      } finally {
        setIsLoading(false);
      }
    },
    [pagination],
  );

  const fetchNextJobByCategory = useCallback(
    async function () {
      if (!category) return;

      setIsLoading(true);
      reset();

      const payload = {
        page: pagination.page + 1,
        size: 10,
        search: category,
      };

      try {
        const response = await getJobsByCategory(payload);
        const content = response.data?.data?.content || [];
        const paginationData = {
          pageNo: response.data?.data?.pageNo ?? -1,
          totalPages: response.data?.data?.totalPages ?? -1,
          last: response.data?.data?.last ?? true,
          totalElements: response.data?.data?.totalElements ?? -1,
        };

        setJobs(content);
        setPagination((prev) => ({ ...prev, page: prev.page + 1 }));
        setPaginationMetadata(paginationData);
        setIsFilterMode(true);
      } catch (error) {
        showErrorMsg(error);
      } finally {
        setIsLoading(false);
      }
    },
    [pagination, category],
  );

  const fetchPreviousJob = useCallback(
    async function () {
      setIsLoading(true);
      reset();

      const payload = {
        page: pagination.page - 1,
        size: 10,
      };

      try {
        const response = await getJobs(payload);
        const content = response.data?.data?.content || [];
        const paginationData = {
          pageNo: response.data?.data?.pageNo ?? -1,
          totalPages: response.data?.data?.totalPages ?? -1,
          last: response.data?.data?.last ?? true,
          totalElements: response.data?.data?.totalElements ?? -1,
        };

        setJobs(content);
        setPagination((prev) => ({ ...prev, page: prev.page - 1 }));
        setPaginationMetadata(paginationData);
      } catch (error) {
        showErrorMsg(error);
      } finally {
        setIsLoading(false);
      }
    },
    [pagination],
  );

  const fetchPreviousJobByCategory = useCallback(
    async function () {
      if (!category) return;

      setIsLoading(true);
      reset();

      const payload = {
        page: pagination.page - 1,
        size: 10,
        search: category,
      };

      try {
        const response = await getJobsByCategory(payload);
        const content = response.data?.data?.content || [];
        const paginationData = {
          pageNo: response.data?.data?.pageNo ?? -1,
          totalPages: response.data?.data?.totalPages ?? -1,
          last: response.data?.data?.last ?? true,
          totalElements: response.data?.data?.totalElements ?? -1,
        };

        setJobs(content);
        setPagination((prev) => ({ ...prev, page: prev.page - 1 }));
        setPaginationMetadata(paginationData);
        setIsFilterMode(true);
      } catch (error) {
        showErrorMsg(error);
      } finally {
        setIsLoading(false);
      }
    },
    [pagination, category],
  );

  const fetchJobByApplicationId = useCallback(async function (applicationId) {
    setIsJobDetailsLoading(true);
    reset();

    try {
      const response = await getJobById(applicationId);
      const content = response.data?.data || {};

      setJobDetails(content);
    } catch {
      setJobDetails(null);
    } finally {
      setIsJobDetailsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllJobs();
  }, []);

  return {
    handleAlertOnClose,
    fetchJobByApplicationId,
    fetchNextJob,
    fetchPreviousJob,
    fetchAllJobs,
    fetchAllJobsByCategory,
    fetchAllJobsByApplicationId,
    fetchNextJobByCategory,
    fetchPreviousJobByCategory,
    jobs,
    isLoading,
    freelanceJobs,
    isFreelanceLoading,
    freelancePaginationMetadata,
    fetchAllFreelanceJobs,
    fetchNextFreelanceJob,
    fetchPreviousFreelanceJob,
    alert,
    isJobDetailsLoading,
    jobDetails,
    paginationMetadata,
    isFilterMode,
  };
}

export default useHome;
