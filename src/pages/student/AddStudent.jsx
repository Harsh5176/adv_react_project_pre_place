import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Grid,
  Paper,
  Stack,
} from "@mui/material";
import * as yup from "yup";
// ⭐ No more axios import
import { useNavigate, useParams } from "react-router-dom";

// ⭐ Define the base URL
const MOCK_API_URL = "https://66a9bf9e613eced4eba61459.mockapi.io";

const validationSchema = yup.object({
  student_name: yup.string().required("Student name is required"),
  email: yup.string().email("Enter a valid email").required("Email is required"),
  major: yup.string().required("Major is required"),
});

export default function AddStudent() {
  const [data, setData] = useState({
    student_name: "",
    email: "",
    major: "",
    enrollment_year: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  // Fetch existing student for edit mode
  useEffect(() => {
    if (!id) return;
    setLoading(true);

    // ⭐ Use fetch to get data for editing
    fetch(`${MOCK_API_URL}/student/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch student");
        }
        return res.json();
      })
      .then((student) => {
        setData({
          student_name: student.student_name || "",
          email: student.email || "",
          major: student.major || "",
          enrollment_year: student.enrollment_year || "",
        });
      })
      .catch((err) => console.error("Failed to fetch student:", err))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => {
    setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  // Submit handler
  const handleSave = async () => {
    setErrors({});
    try {
      await validationSchema.validate(data, { abortEarly: false });
    } catch (validationErr) {
      const parsed = {};
      if (validationErr.inner && validationErr.inner.length) {
        for (const err of validationErr.inner) parsed[err.path] = err.message;
      }
      setErrors(parsed);
      return;
    }

    setLoading(true);
    try {
      // ⭐ Determine URL and Method
      const isEdit = Boolean(id);
      const url = isEdit
        ? `${MOCK_API_URL}/student/${id}`
        : `${MOCK_API_URL}/student`;

      const method = isEdit ? "PUT" : "POST";

      // ⭐ Use fetch with options for POST/PUT
      const response = await fetch(url, {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to save student");
      }

      navigate("/students");
    } catch (err) {
      console.error("Save failed:", err);
      setErrors({ _server: "Failed to save student. Try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", mt: 3, mb: 3 }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, md: 3.5 },
          borderRadius: 4,
          background:
            "linear-gradient(135deg, rgba(15,23,42,0.96), rgba(15,23,42,0.92))",
          border: "1px solid rgba(148,163,184,0.4)",
          boxShadow: "0 26px 70px rgba(15,23,42,0.95)",
        }}
      >
        <Stack spacing={3}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            <Box>
              <Typography
                variant="overline"
                sx={{
                  letterSpacing: 3,
                  textTransform: "uppercase",
                  color: "rgba(148,163,184,0.9)",
                }}
              >
                {id ? "Edit" : "New"} student
              </Typography>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  background:
                    "linear-gradient(90deg, #4f46e5, #6366f1, #ec4899)",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                {id ? "Edit Student" : "Add New Student"}
              </Typography>
            </Box>

            <Box sx={{ display: "flex", gap: 1.5 }}>
              <Button
                variant="outlined"
                onClick={() => navigate("/students")}
                disabled={loading}
                sx={{ borderRadius: 999, textTransform: "none" }}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                onClick={handleSave}
                disabled={loading}
                sx={{
                  borderRadius: 999,
                  textTransform: "none",
                  fontWeight: 700,
                  px: 3,
                  backgroundImage:
                    "linear-gradient(90deg, #6366f1, #4f46e5, #ec4899)",
                  boxShadow: "0 14px 32px rgba(79,70,229,0.6)",
                  "&:hover": {
                    backgroundImage:
                      "linear-gradient(90deg, #4f46e5, #4338ca, #db2777)",
                  },
                }}
              >
                {id ? "Update Student" : "Create Student"}
              </Button>
            </Box>
          </Box>

          {errors._server && (
            <Typography color="error" variant="body2">
              {errors._server}
            </Typography>
          )}

          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField
                label="Student Name"
                name="student_name"
                fullWidth
                value={data.student_name}
                onChange={handleChange}
                error={Boolean(errors.student_name)}
                helperText={errors.student_name}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                label="Email"
                name="email"
                fullWidth
                value={data.email}
                onChange={handleChange}
                error={Boolean(errors.email)}
                helperText={errors.email}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                label="Major"
                name="major"
                fullWidth
                value={data.major}
                onChange={handleChange}
                error={Boolean(errors.major)}
                helperText={errors.major}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                label="Enrollment Year"
                name="enrollment_year"
                type="number"
                fullWidth
                value={data.enrollment_year}
                onChange={handleChange}
              />
            </Grid>
          </Grid>
        </Stack>
      </Paper>
    </Box>
  );
}
