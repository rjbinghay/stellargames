import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import AuthLayout from "./layouts/AuthLayout";
import ScrollToTopLayout from "./layouts/ScrollToTopLayout";
import HomePage from "./pages/HomePage";
import GameDetailPage from "./pages/GameDetailPage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import TermsOfServicePage from "./pages/TermsOfServicePage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import WishlistPage from "./pages/WishlistPage";
import RecentlyViewedPage from "./pages/RecentlyViewedPage";
import appConfig from "./config/appConfig";

const router = createBrowserRouter([
  {
    element: <ScrollToTopLayout />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: "/", element: <HomePage /> },
          { path: "/genre/:genreSlug", element: <HomePage /> },
          { path: "/games/:id", element: <GameDetailPage /> },
          { path: "/wishlist", element: <WishlistPage /> },
          { path: "/recently-viewed", element: <RecentlyViewedPage /> },
        ],
      },
      {
        element: <AuthLayout />,
        children: [
          { path: "/login", element: <LoginPage /> },
          { path: "/register", element: <RegisterPage /> },
          { path: "/forgot-password", element: <ForgotPasswordPage /> },
          { path: "/profile", element: <ProfilePage /> },
          { path: "/terms", element: <TermsOfServicePage /> },
          { path: "/privacy", element: <PrivacyPolicyPage /> },
        ],
      },
    ],
  },
], {
  basename: appConfig.appBasePath,
});

function App() {
  return <RouterProvider router={router} />;
}

export default App;
