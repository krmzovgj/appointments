// app/hooks/useStores.ts
import { useState, useCallback } from "react";
import { Store } from "../data/models";
import TenantConfig from "../constants/TenantConfig";
import Urls from "../constants/Urls";

interface StoreState {
  stores: Store[];
  loadingStores: boolean;
  error: Error | null;
}

export const useStores = (accessToken: string) => {
  const [state, setState] = useState<StoreState>({
    stores: [],
    loadingStores: false,
    error: null,
  });

  const fetchStores = useCallback(async () => {
    setState((prev) => ({ ...prev, loadingStores: true, error: null }));

    try {
      const response = await fetch(
        `${Urls.backend}/stores?tenantId=${TenantConfig.tenantId}`,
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
        setState({
          stores: data.elements,
          loadingStores: false,
          error: null,
        });
      } else {
        throw new Error(`Fetch failed with status: ${response.status}`);
      }
    } catch (error) {
      setState((prev) => ({
        ...prev,
        loadingStores: false,
        error: error instanceof Error ? error : new Error("Unknown error"),
      }));
    }
  }, [accessToken]); // accessToken is a dependency since it's used in the fetch

  return {
    stores: state.stores,
    loadingStores: state.loadingStores,
    error: state.error,
    fetchStores,
  };
};
export default {};
