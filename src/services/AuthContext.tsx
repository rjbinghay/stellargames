import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { AxiosError, InternalAxiosRequestConfig } from "axios";
import apiClient, { apiRoutes } from "./apiClient";
import { clearWishlistCache } from "../utils/wishlist";

interface User {
  id: string;
  email: string;
  firstname: string;
  lastname: string;
  date_of_birth?: string;
  biography?: string;
  avatar_updated_at?: string | null;
}

interface RegisterPayload {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
  date_of_birth: string;
}

interface UserResponse {
  id: string | number;
  email: string;
  firstname: string;
  lastname: string;
  date_of_birth?: string;
  biography?: string;
  avatar_updated_at?: string | null;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  register: (data: RegisterPayload) => Promise<void>;
  refreshUser: () => Promise<void>;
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
  const hasCheckedSession = useRef(false);
  const AUTH_SESSION_KEY = "stellar_has_session";

  const syncUser = (data: UserResponse) => {
    setUser({
      id: String(data.id),
      email: data.email,
      firstname: data.firstname,
      lastname: data.lastname,
      date_of_birth: data.date_of_birth,
      biography: data.biography ?? "",
      avatar_updated_at: data.avatar_updated_at ?? null,
    });
  };

  const refreshUser = useCallback(async () => {
    const res = await apiClient.get(apiRoutes.users.me);
    syncUser(res.data);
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
        const isRefreshCall = original?.url?.includes(apiRoutes.auth.refresh);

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
          await apiClient.post(apiRoutes.auth.refresh);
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
      },
    );

    return () => apiClient.interceptors.response.eject(id);
  }, []);

  // On mount, check if a session cookie is already valid
  useEffect(() => {
    if (hasCheckedSession.current) return;
    hasCheckedSession.current = true;

    const hadSession = localStorage.getItem(AUTH_SESSION_KEY) === "true";

    if (!hadSession) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    refreshUser()
      .catch(() => setUser(null))
      .finally(() => setIsLoading(false));
  }, [refreshUser]);

  const login = useCallback(
    async (email: string, password: string) => {
      await apiClient.post(apiRoutes.users.login, { email, password });
      localStorage.setItem(AUTH_SESSION_KEY, "true");
      await refreshUser();
    },
    [refreshUser],
  );

  const register = useCallback(
    async (data: RegisterPayload) => {
      await apiClient.post(apiRoutes.users.register, data);
      localStorage.setItem(AUTH_SESSION_KEY, "true");
      await refreshUser();
    },
    [refreshUser],
  );

  const logout = useCallback(async () => {
    try {
      await apiClient.post(apiRoutes.auth.logout);
    } finally {
      setUser(null);
      clearWishlistCache();
      localStorage.removeItem(AUTH_SESSION_KEY);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isLoading, login, logout, register, refreshUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};
