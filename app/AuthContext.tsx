import { removeToken, saveToken } from "@/utils";
import React, {
  createContext,
  ReactNode,
  useContext,
  useState,
  useMemo,
  useCallback,
} from "react";
import TenantConfig from "./constants/TenantConfig";
import Urls from "./constants/Urls";
import { AuthData, Employee, Person, PersonRole } from "./data/models";

interface AuthContextType {
  person: Person | null;
  authData: AuthData | null;
  currentEmployee: Employee | null;
  setAuthData: (person: Person | null, authData: AuthData | null) => void;
  clearAuthData: () => void;
  fetchPerson: (
    accessToken: string | null,
    expirationDate: string | null
  ) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [person, setPerson] = useState<Person | null>(null);
  const [authData, setAuthDataState] = useState<AuthData | null>(null);
  const [currentEmployee, setCurrentEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(false);

  const setAuthData = useCallback(
    (newPerson: Person | null, newAuthData: AuthData | null) => {
      setPerson(newPerson);
      setAuthDataState(newAuthData);
      if (newAuthData)
        saveToken(newAuthData.accessToken, newAuthData.expiration);
      if (!newPerson) setCurrentEmployee(null);
    },
    []
  );

  const clearAuthData = useCallback(() => {
    setPerson(null);
    setAuthDataState(null);
    setCurrentEmployee(null);
    removeToken();
  }, []);

  const fetchEmployee = useCallback(
    async (
      personId: string,
      accessToken: string,
      controller: AbortController
    ) => {
      try {
        const response = await fetch(
          `${Urls.backend}/employee?employeeId=${personId}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${accessToken}`,
              "TENANT-ID": TenantConfig.tenantId,
            },
            signal: controller.signal,
          }
        );

        if (response.ok) {
          const employeeData = await response.json();
          setCurrentEmployee(employeeData);
        } else {
          setCurrentEmployee(null);
        }
      } catch (error) {}
    },
    []
  );

  const fetchPerson = useCallback(
    async (accessToken: string | null, expirationDate: string | null) => {
      if (!accessToken || !expirationDate) {
        setAuthData(null, null);
        setCurrentEmployee(null);
        return;
      }

      setLoading(true);
      const controller = new AbortController();
      try {
        const response = await fetch(`${Urls.backend}/person`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
            "TENANT-ID": TenantConfig.tenantId,
          },
          signal: controller.signal,
        });

        if (response.ok) {
          const personData = await response.json();
          setAuthData(personData, { accessToken, expiration: expirationDate });
          if (personData.role === PersonRole.MANAGER && personData.id) {
            await fetchEmployee(personData.id, accessToken, controller);
          }
        } else {
          setAuthData(null, null);
          setCurrentEmployee(null);
        }
      } catch (error) {
        setAuthData(null, null);
        setCurrentEmployee(null);
      } finally {
        setLoading(false);
      }
      return () => controller.abort();
    },
    [setAuthData, fetchEmployee]
  );

  const value: any = useMemo(
    () => ({
      person,
      authData,
      currentEmployee,
      setAuthData,
      clearAuthData,
      fetchPerson,
    }),
    [person, authData, currentEmployee, setAuthData, clearAuthData, fetchPerson]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined)
    throw new Error("useAuth must be used within an AuthProvider");
  return context;
};

export default AuthProvider;
