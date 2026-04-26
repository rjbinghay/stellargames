import { Box, Grid, GridItem } from "@chakra-ui/react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import { AUTH_BACKGROUND_OPACITY, LAYOUT_WIDTH } from "../config/appConfig";
import useRandomGameBackground from "../hooks/useRandomGameBackground";
import { useEffect } from "react";
import SiteFooter from "../components/SiteFooter";

const AuthLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const bgImage = useRandomGameBackground("auth", location.pathname);

  useEffect(() => {
    const pageTitle =
      location.pathname === "/login"
        ? "Sign In"
        : location.pathname === "/register"
          ? "Create Account"
          : location.pathname === "/forgot-password"
            ? "Forgot Password"
            : location.pathname === "/profile"
              ? "Profile"
              : location.pathname === "/terms"
                ? "Terms of Service"
                : location.pathname === "/privacy"
                  ? "Privacy Policy"
                  : "Authentication";

    document.title = `Stellar Games - ${pageTitle}`;
  }, [location.pathname]);

  return (
    <>
      {bgImage && (
        <Box
          position="fixed"
          inset={0}
          backgroundImage={`url(${bgImage})`}
          backgroundSize="cover"
          backgroundPosition="center"
          opacity={AUTH_BACKGROUND_OPACITY}
          zIndex={0}
          pointerEvents="none"
        />
      )}
      <Box
        position="relative"
        zIndex={1}
        width={{ base: "100%", lg: LAYOUT_WIDTH }}
        mx="auto"
      >
        <Grid templateAreas={`"nav" "main" "footer"`} templateColumns="1fr">
          <GridItem area="nav">
            <NavBar onSearch={() => navigate("/")} />
          </GridItem>
          <GridItem area="main">
            <Outlet />
          </GridItem>
          <GridItem area="footer">
            <SiteFooter />
          </GridItem>
        </Grid>
      </Box>
    </>
  );
};

export default AuthLayout;
