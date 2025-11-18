import React, { useState } from "react";
import {
  Avatar,
  Button,
  TextField,
  Typography,
  Container,
  Box,
  CssBaseline,
  Paper,
  Alert,
  Link,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [identifier, setIdentifier] = useState(""); // email or username
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigator = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!identifier || !password) {
      setError("Please fill in all fields!");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("http://91.108.104.14:3001/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: identifier,
          email: identifier,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "Unable to login!");

      //Store token and redirect
      localStorage.setItem("token", data.token);
      navigator("/");
    } catch (err) {
      setError(err.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        px: 2,
        py: 4,
        backgroundImage:
          "radial-gradient(circle at top left, rgba(59,130,246,0.35), transparent 55%)," +
          "radial-gradient(circle at bottom right, rgba(236,72,153,0.35), transparent 55%)," +
          "linear-gradient(135deg, #020617 0%, #020617 40%, #111827 100%)",
      }}
    >
      <Container component="main" maxWidth="md">
        <CssBaseline />
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 4 },
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch",
            borderRadius: 4,
            boxShadow: "0 24px 60px rgba(15, 23, 42, 0.55)",
            background:
              "linear-gradient(135deg, #ffffff 0%, #f9fafb 35%, #e5e7eb 100%)",
            position: "relative",
            overflow: "hidden",
            border: "1px solid rgba(148,163,184,0.35)",
            "&::before": {
              content: '""',
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at top left, rgba(59,130,246,0.18), transparent 55%)," +
                "radial-gradient(circle at bottom right, rgba(236,72,153,0.18), transparent 55%)",
              opacity: 1,
              pointerEvents: "none",
            },
          }}
        >
          <Box
            sx={{
              position: "relative",
              zIndex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Avatar sx={{ mb: 1.5, bgcolor: "primary.main", boxShadow: 3 }}>
              <LockOutlinedIcon />
            </Avatar>

            <Typography
              component="h1"
              variant="h5"
              sx={{
                fontWeight: 800,
                letterSpacing: 0.3,
                background: "linear-gradient(90deg, #4f46e5, #ec4899)",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              Welcome back
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                mt: 0.75,
                textAlign: "center",
                maxWidth: 360,
              }}
            >
              Sign in to continue to your dashboard and pick up where you left off.
            </Typography>
          </Box>

          {error && (
            <Alert
              severity="error"
              sx={{
                mb: 2,
                width: "100%",
                borderRadius: 2,
                boxShadow: "0 12px 30px rgba(220,38,38,0.25)",
              }}
            >
              {error}
            </Alert>
          )}

          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ mt: 1.5, width: "100%", position: "relative", zIndex: 1 }}
          >
            <TextField
              margin="normal"
              fullWidth
              required
              label="Email or Username"
              name="identifier"
              autoFocus
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2.5,
                  bgcolor: "rgba(248,250,252,0.95)",
                  "& fieldset": {
                    borderColor: "#e5e7eb",
                  },
                  "&:hover fieldset": {
                    borderColor: "#6366f1",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#6366f1",
                    boxShadow: "0 0 0 1px rgba(79,70,229,0.35)",
                  },
                },
              }}
            />

            <TextField
              margin="normal"
              fullWidth
              required
              label="Password"
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2.5,
                  bgcolor: "rgba(248,250,252,0.95)",
                  "& fieldset": {
                    borderColor: "#e5e7eb",
                  },
                  "&:hover fieldset": {
                    borderColor: "#6366f1",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#6366f1",
                    boxShadow: "0 0 0 1px rgba(79,70,229,0.35)",
                  },
                },
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                mt: 3,
                mb: 2,
                borderRadius: 999,
                py: 1.25,
                textTransform: "none",
                fontWeight: 700,
                letterSpacing: 0.3,
                backgroundImage: "linear-gradient(90deg, #6366f1, #ec4899)",
                boxShadow: "0 18px 40px rgba(79,70,229,0.45)",
                "&:hover": {
                  backgroundImage: "linear-gradient(90deg, #4f46e5, #db2777)",
                  boxShadow: "0 22px 50px rgba(79,70,229,0.65)",
                },
              }}
              disabled={loading}
            >
              {loading ? "Signing in..." : "Login"}
            </Button>

            <Box textAlign="center" sx={{ mt: 1.5 }}>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                Don't have an account?{" "}
                <Link
                  href="/register"
                  underline="hover"
                  sx={{ fontWeight: "bold", color: "#4f46e5" }}
                >
                  Register
                </Link>
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;
