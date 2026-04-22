import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import apiClient from "../services/apiClient";
import { AxiosError, InternalAxiosRequestConfig } from "axios";

interface User {
  firstName: string;
}

interface RegisterPayload {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
  date_of_birth: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  register: (data: RegisterPayload) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const isRefreshing = useRef(false);
  const refreshQueue = useRef<Array<(ok: boolean) => void>>([]);

  const fetchMe = useCallback(async () => {
    const res = await apiClient.get("/users/me");
    setUser({ firstName: res.data.firstname ?? res.data.first_name ?? res.data.firstName });
  }, []);

  // Intercept 401s, attempt token refresh, then replay the failed request
  useEffect(() => {
    const id = apiClient.interceptors.response.use(
      (res) => res,
      async (error: AxiosError) => {
        const original = error.config as InternalAxiosRequestConfig & {
          _retry?: boolean;
        };

        const is401 = error.response?.status === 401;
        const isRefreshCall = original?.url?.includes("/auth/refresh");

        if (!is401 || original?._retry || isRefreshCall) {
          return Promise.reject(error);
        }

        if (isRefreshing.current) {
          return new Promise((resolve, reject) => {
            refreshQueue.current.push((ok) => {
              if (ok) resolve(apiClient(original));
              else reject(error);
            });
          });
        }

        isRefreshing.current = true;
        original._retry = true;

        try {
          await apiClient.post("/auth/refresh");
          refreshQueue.current.forEach((cb) => cb(true));
          refreshQueue.current = [];
          return apiClient(original);
        } catch {
          refreshQueue.current.forEach((cb) => cb(false));
          refreshQueue.current = [];
          setUser(null);
          return Promise.reject(error);
        } finally {
          isRefreshing.current = false;
        }
      }
    );

    return () => apiClient.interceptors.response.eject(id);
  }, []);

  // On mount, check if a session cookie is already valid
  useEffect(() => {
    fetchMe()
      .catch(() => setUser(null))
      .finally(() => setIsLoading(false));
  }, [fetchMe]);

  const login = useCallback(
    async (email: string, password: string) => {
      await apiClient.post("/users/login", { email, password });
      await fetchMe();
    },
    [fetchMe]
  );

  const register = useCallback(
    async (data: RegisterPayload) => {
      await apiClient.post("/users/register", data);
      await fetchMe();
    },
    [fetchMe]
  );

  const logout = useCallback(async () => {
    try {
      await apiClient.post("/auth/logout");
    } finally {
      setUser(null);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};
