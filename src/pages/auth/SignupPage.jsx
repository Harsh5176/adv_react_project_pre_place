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
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all fields!");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("http://91.108.104.14:3001/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: name,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "Registration failed!");

      setSuccess("Registration successful! Redirecting to login...");
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        window.location.href = "/login";
      }, 1500);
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
              <PersonAddAltOutlinedIcon />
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
              Create your account
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                mt: 0.75,
                textAlign: "center",
                maxWidth: 380,
              }}
            >
              Join us and start exploring all the features tailored just for you.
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
          {success && (
            <Alert
              severity="success"
              sx={{
                mb: 2,
                width: "100%",
                borderRadius: 2,
                boxShadow: "0 12px 30px rgba(22,163,74,0.25)",
              }}
            >
              {success}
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
              label="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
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
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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

            <TextField
              margin="normal"
              fullWidth
              required
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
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
              {loading ? "Registering..." : "Register"}
            </Button>

            <Box textAlign="center" sx={{ mt: 1.5 }}>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                Already have an account?{" "}
                <Link
                  href="/login"
                  underline="hover"
                  sx={{ fontWeight: "bold", color: "#4f46e5" }}
                >
                  Login
                </Link>
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Register;
