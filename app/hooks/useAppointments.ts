import { useCallback, useState } from "react";
import { Appointment, AppointmentStatus } from "@/app/data/models";
import { useAuth } from "@/app/AuthContext";
import Urls from "@/app/constants/Urls";
import TenantConfig from "@/app/constants/TenantConfig";
import * as Haptics from "expo-haptics";

export interface AppointmentState {
  totalElements: number;
  totalPages: number;
  pageNumber: number;
  pageSize: number;
  hasNextPage: boolean;
  elements: Appointment[];
}

export const useAppointments = () => {
  const { authData, person } = useAuth();
  const [appointments, setAppointments] = useState<
    AppointmentState | undefined
  >();
  const [pageNumber, setPageNumber] = useState(0);
  const [loading, setLoading] = useState(false); // Added loading state
  const [loadingMore, setLoadingMore] = useState(false);
  const [statusLoading, setStatusLoading] = useState(false);
  const [currentDate, setCurrentDate] = useState<string>("");

  const fetchAppointments = useCallback(
    async (
      page: number,
      pageSize: number,
      date: string | null,
      statuses: AppointmentStatus[]
    ) => {
      if (!authData?.accessToken || !person?.id) return;
      const controller = new AbortController(); 
      try {
        setPageNumber(page);
        const response = await fetch(
          `${Urls.backend}/appointments?personId=${person?.id}&pageNumber=${page}&pageSize=${pageSize}&statuses=${statuses}&date=${date ?? ""}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${authData?.accessToken}`,
              "TENANT-ID": TenantConfig.tenantId,
            },
            signal: controller.signal, // Add signal
          }
        );
        if (response.ok) {
          const data = await response.json();
          setAppointments((prev) => ({
            ...data,
            elements:
              page === 0
                ? data.elements
                : [...(prev?.elements || []), ...data.elements],
          }));
        }
      } catch (error) {
      }
      return () => controller.abort(); 
    },
    [authData?.accessToken, person?.id]
  );

  const refreshAppointments = useCallback(
    async (
      isFilterChange: boolean = false,
      skipLoading: boolean = false,
      date: string | null = null,
      statuses: AppointmentStatus[]
    ) => {
      if (!authData?.accessToken || !person?.id) return;

      if (!skipLoading) {
        setLoading(true);
      }
      
      setCurrentDate(date || "");

      try {
        await fetchAppointments(0, 10, date, statuses);
      } finally {
        if (!skipLoading || date !== null) {
          setLoading(false);
        }
      }
    },
    [authData?.accessToken, person?.id, fetchAppointments]
  );

  const loadMoreAppointments = useCallback(
    (statuses?: AppointmentStatus[]) => {
      if (!appointments?.hasNextPage || !authData?.accessToken || !person?.id)
        return;
      setLoadingMore(true);
      const statusesToFetch =
        statuses && statuses.length > 0
          ? statuses
          : (["CREATED", "APPROVED"] as AppointmentStatus[]);
      fetchAppointments(
        pageNumber + 1,
        10,
        currentDate,
        statusesToFetch
      ).finally(() => {
        setLoadingMore(false);
      });
    },
    [
      appointments?.hasNextPage,
      authData?.accessToken,
      person?.id,
      pageNumber,
      currentDate,
    ]
  );

  const updateAppointmentStatus = useCallback(
    async (
      newStatus: AppointmentStatus,
      id: string,
      statuses?: AppointmentStatus[]
    ) => {
      setStatusLoading(true);
      try {
        const response = await fetch(
          `${Urls.backend}/appointment?appointmentId=${id}`,
          {
            method: "PATCH",
            headers: {
              Authorization: `Bearer ${authData?.accessToken}`,
              "Content-Type": "application/json",
              "Tenant-Id": TenantConfig.tenantId,
            },
            body: JSON.stringify({ status: newStatus }),
          }
        );
        if (response.ok) {
          Haptics.impactAsync();
          const statusesToFetch =
            statuses && statuses.length > 0
              ? statuses
              : [AppointmentStatus.APPROVED, AppointmentStatus.CREATED];
          await refreshAppointments(false, true, currentDate, statusesToFetch);
        }
      } catch (error) {
      } finally {
        setStatusLoading(false);
      }
    },
    [authData?.accessToken, refreshAppointments, currentDate]
  );

  return {
    appointments,
    loading, 
    loadingMore,
    statusLoading,
    fetchAppointments,
    refreshAppointments,
    loadMoreAppointments,
    updateAppointmentStatus,
  };
};

export default {};
