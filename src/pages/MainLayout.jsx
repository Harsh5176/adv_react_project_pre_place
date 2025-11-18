import React from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import {
  AppBar,
  Box,
  Button,
  Container,
  Toolbar,
  Typography,
} from "@mui/material";

// This component combines yourProtectedRoute logic with a main layout
export default function MainLayout() {
  const navigate = useNavigate();

  // Simple auth check - adjust as needed
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <Box
      sx={{
        flexGrow: 1,
        minHeight: "100vh",
        backgroundImage:
          "radial-gradient(circle at top left, rgba(59,130,246,0.25), transparent 55%)," +
          "radial-gradient(circle at bottom right, rgba(236,72,153,0.25), transparent 55%)," +
          "linear-gradient(135deg, #020617 0%, #020617 40%, #0b1120 100%)",
      }}
    >
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backgroundColor: "rgba(15,23,42,0.92)",
          backdropFilter: "blur(18px)",
          borderBottom: "1px solid rgba(148,163,184,0.35)",
        }}
      >
        <Toolbar sx={{ py: 1.2 }}>
          <Typography
            variant="h6"
            component="div"
            sx={{
              flexGrow: 1,
              fontWeight: 700,
              letterSpacing: 0.5,
              background: "linear-gradient(90deg, #38bdf8, #6366f1)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            My App
          </Typography>

          {/* Navigation Links */}
          <Button
            color="inherit"
            onClick={() => navigate("/")}
            sx={{ textTransform: "none", fontWeight: 500, mx: 0.5 }}
          >
            Home
          </Button>
          <Button
            color="inherit"
            onClick={() => navigate("/contacts")}
            sx={{ textTransform: "none", fontWeight: 500, mx: 0.5 }}
          >
            Contacts
          </Button>
          <Button
            color="inherit"
            onClick={() => navigate("/students")}
            sx={{ textTransform: "none", fontWeight: 500, mx: 0.5 }}
          >
            Students
          </Button>
          <Button
            color="inherit"
            onClick={() => navigate("/faculty")}
            sx={{ textTransform: "none", fontWeight: 500, mx: 0.5 }}
          >
            Faculty
          </Button>
          <Button
            color="inherit"
            onClick={() => navigate("/about")}
            sx={{ textTransform: "none", fontWeight: 500, mx: 0.5 }}
          >
            About
          </Button>

          {/* Logout Button */}
          <Button
            color="warning"
            variant="contained"
            onClick={handleLogout}
            sx={{
              ml: 2,
              borderRadius: 999,
              textTransform: "none",
              fontWeight: 600,
              boxShadow: "0 10px 28px rgba(248,250,252,0.35)",
            }}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      {/* Page content gets rendered here */}
      <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
        <Box
          sx={{
            borderRadius: 4,
            p: { xs: 2, md: 3 },
            backgroundColor: "rgba(15,23,42,0.85)",
            border: "1px solid rgba(148,163,184,0.3)",
            boxShadow: "0 24px 70px rgba(15,23,42,0.95)",
          }}
        >
          <Outlet />
        </Box>
      </Container>
    </Box>
  );
}
