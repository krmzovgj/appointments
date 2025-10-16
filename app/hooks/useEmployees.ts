// app/hooks/useEmployees.ts
import { useState, useCallback } from "react";
import TenantConfig from "../constants/TenantConfig";
import Urls from "../constants/Urls";
import { Employee } from "../data/models";

interface EmployeeState {
  employees: Employee[];
  fetchEmployees: (
    accessToken: string | undefined,
    storeId: number | undefined,
    skipLoading?: boolean
  ) => Promise<void>;
  loadingEmployees: boolean; // Added loadingEmployees state
}

export const useEmployees = (): EmployeeState => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loadingEmployees, setloadingEmployees] = useState<boolean>(false); // Added loadingEmployees state

  const fetchEmployees = useCallback(
    async (
      accessToken: string | undefined,
      storeId: number | undefined,
      skipLoading?: boolean
    ) => {
      if (!accessToken || !storeId) {
        return;
      }

      if (!skipLoading) {
        setloadingEmployees(true); // Set loadingEmployees to true before fetch
      }
      try {
        const response = await fetch(
          `${Urls.backend}/employees?storeId=${storeId}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${accessToken}`,
              "TENANT-ID": TenantConfig.tenantId,
            },
          }
        );

        if (response.ok) {
          const data = await response.json();
          setEmployees(data);
        } else {
        }
      } catch (error) {
      } finally {
        setloadingEmployees(false); // Set loading to false after fetch completes (success or failure)
      }
    },
    []
  );

  return {
    employees,
    fetchEmployees,
    loadingEmployees, 
  };
};

export default {};
