import React from "react";
import { Box, Typography, Button, Container } from "@mui/material";

export default function HomePage() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        px: 2,
        py: 6,
        position: "relative",
        overflow: "hidden",
        backgroundImage:
          "radial-gradient(circle at top left, rgba(59,130,246,0.35), transparent 55%)," +
          "radial-gradient(circle at bottom right, rgba(236,72,153,0.35), transparent 55%)," +
          "linear-gradient(135deg, #020617 0%, #020617 40%, #111827 100%)",
      }}
    >
      {/* Floating Glow Orbs */}
      <Box
        sx={{
          position: "absolute",
          width: 260,
          height: 260,
          borderRadius: "50%",
          background: "rgba(59,130,246,0.4)",
          filter: "blur(120px)",
          top: "-6%",
          left: "-4%",
          animation: "float 7s ease-in-out infinite",
        }}
      />

      <Box
        sx={{
          position: "absolute",
          width: 320,
          height: 320,
          borderRadius: "50%",
          background: "rgba(236,72,153,0.45)",
          filter: "blur(140px)",
          bottom: "-8%",
          right: "-4%",
          animation: "float 9s ease-in-out infinite reverse",
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.15fr 0.95fr" },
            gap: { xs: 6, md: 8 },
            alignItems: "center",
          }}
        >
          {/* Left: Hero text */}
          <Box>
            <Typography
              variant="overline"
              sx={{
                letterSpacing: 3,
                textTransform: "uppercase",
                color: "rgba(226,232,240,0.85)",
              }}
            >
              Dashboard Portal
            </Typography>

            <Typography
              variant="h2"
              sx={{
                mt: 1,
                fontWeight: 900,
                lineHeight: 1.1,
                background:
                  "linear-gradient(90deg, #4f46e5, #6366f1, #ec4899)",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              Everything you need in one beautiful place.
            </Typography>

            <Typography
              variant="h6"
              sx={{
                mt: 2.5,
                maxWidth: 520,
                color: "rgba(226,232,240,0.9)",
                lineHeight: 1.7,
                fontWeight: 300,
              }}
            >
              Manage contacts, students, faculty and more with a clean, modern
              interface designed to keep you focused on what matters.
            </Typography>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2.5, mt: 4 }}>
              <Button
                variant="contained"
                size="large"
                sx={{
                  px: 5,
                  py: 1.6,
                  borderRadius: 999,
                  textTransform: "none",
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  letterSpacing: 0.3,
                  backgroundImage:
                    "linear-gradient(90deg, #6366f1, #4f46e5, #ec4899)",
                  boxShadow: "0 20px 45px rgba(79,70,229,0.55)",
                  "&:hover": {
                    backgroundImage:
                      "linear-gradient(90deg, #4f46e5, #4338ca, #db2777)",
                    boxShadow: "0 26px 60px rgba(79,70,229,0.8)",
                  },
                }}
              >
                Explore dashboard
              </Button>

              <Button
                variant="outlined"
                size="large"
                sx={{
                  px: 4,
                  py: 1.6,
                  borderRadius: 999,
                  textTransform: "none",
                  fontSize: "1.05rem",
                  borderColor: "rgba(148,163,184,0.75)",
                  color: "rgba(226,232,240,0.9)",
                  backdropFilter: "blur(12px)",
                  backgroundColor: "rgba(15,23,42,0.35)",
                  "&:hover": {
                    borderColor: "#6366f1",
                    backgroundColor: "rgba(15,23,42,0.7)",
                  },
                }}
              >
                View insights
              </Button>
            </Box>
          </Box>

          {/* Right: Highlight card */}
          <Box
            sx={{
              backdropFilter: "blur(18px)",
              background: "rgba(15,23,42,0.85)",
              borderRadius: 4,
              border: "1px solid rgba(148,163,184,0.35)",
              boxShadow: "0 28px 70px rgba(15,23,42,0.85)",
              p: { xs: 3, md: 4 },
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}
          >
            <Typography
              variant="subtitle2"
              sx={{
                textTransform: "uppercase",
                letterSpacing: 2,
                color: "rgba(148,163,184,0.9)",
              }}
            >
              Snapshot
            </Typography>

            <Typography
              variant="h5"
              sx={{ color: "rgba(226,232,240,0.98)", fontWeight: 700 }}
            >
              Quick overview of your campus data.
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr 1fr", sm: "1fr 1fr" },
                gap: 2.5,
              }}
            >
              {[
                { label: "Contacts", value: "124" },
                { label: "Students", value: "842" },
                { label: "Faculty", value: "67" },
                { label: "Departments", value: "12" },
              ].map((item) => (
                <Box
                  key={item.label}
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    background:
                      "linear-gradient(135deg, rgba(148,163,184,0.08), rgba(148,163,184,0.02))",
                    border: "1px solid rgba(148,163,184,0.35)",
                  }}
                >
                  <Typography
                    variant="subtitle2"
                    sx={{ color: "rgba(148,163,184,0.95)" }}
                  >
                    {item.label}
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ color: "rgba(226,232,240,0.98)", fontWeight: 800 }}
                  >
                    {item.value}
                  </Typography>
                </Box>
              ))}
            </Box>

            <Typography
              variant="body2"
              sx={{ color: "rgba(148,163,184,0.95)", mt: 1 }}
            >
              Data shown here is just a UI preview – connect your backend to make
              it live.
            </Typography>
          </Box>
        </Box>
      </Container>

      {/* Keyframes */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
      `}</style>
    </Box>
  );
}
