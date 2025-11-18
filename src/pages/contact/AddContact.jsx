import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  TextField,
  Typography,
  IconButton,
  Grid,
  Paper,
  MenuItem,
  Switch,
  FormControlLabel,
  Stack,
} from "@mui/material";
import { Add, Delete, Phone, Email } from "@mui/icons-material";
import * as yup from "yup";
import api from "../../api/axios";
import { useNavigate, useParams } from "react-router-dom";

/**
 * AddContact.jsx
 *
 * - Create/Edit contact
 * - Phones & Emails are dynamic (add/remove)
 * - UI uses MUI and is responsive
 * - Uses `api` axios instance for HTTP calls
 */

export default function AddContact() {
  const [data, setData] = useState({
    display_name: "",
    given_name: "",
    family_name: "",
    company: "",
    job_title: "",
    notes: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const [phones, setPhones] = useState([
    { phone_number: "", phone_type: "Office", is_primary: true },
  ]);

  const [emails, setEmails] = useState([
    { email: "", email_type: "Office", is_primary: true },
  ]);

  const phoneTypes = ["Office", "Home", "Personal", "Other"];
  const emailTypes = ["Office", "Home", "Personal", "Other"];

  const { id } = useParams();
  const navigate = useNavigate();

  // Basic validation schema
  const validationSchema = yup.object({
    display_name: yup.string().required("Display name is required"),
    given_name: yup.string().required("Given name is required"),
  });

  // Fetch existing contact for edit mode
  useEffect(() => {
    if (!id) return;
    setLoading(true);
    api
      .get(`/contact/${id}`)
      .then((res) => {
        const contact = res.data?.data?.[0] || {};
        // ensure arrays exist
        setData({
          display_name: contact.display_name || "",
          given_name: contact.given_name || "",
          family_name: contact.family_name || "",
          company: contact.company || "",
          job_title: contact.job_title || "",
          notes: contact.notes || "",
        });
        setPhones(Array.isArray(contact.phones) && contact.phones.length ? contact.phones : phones);
        setEmails(Array.isArray(contact.emails) && contact.emails.length ? contact.emails : emails);
      })
      .catch((err) => {
        console.error("Failed to fetch contact:", err);
      })
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // Handle top-level field changes
  const handleChange = (e) => {
    setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  // Phones helpers
  const addPhone = () =>
    setPhones((prev) => [...prev, { phone_number: "", phone_type: "Personal", is_primary: false }]);

  const updatePhone = (index, patch) =>
    setPhones((prev) => prev.map((p, i) => (i === index ? { ...p, ...patch } : p)));

  const removePhone = (index) => setPhones((prev) => prev.filter((_, i) => i !== index));

  // Emails helpers
  const addEmail = () =>
    setEmails((prev) => [...prev, { email: "", email_type: "Personal", is_primary: false }]);

  const updateEmail = (index, patch) =>
    setEmails((prev) => prev.map((e, i) => (i === index ? { ...e, ...patch } : e)));

  const removeEmail = (index) => setEmails((prev) => prev.filter((_, i) => i !== index));

  // Submit handler (create or update)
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

    // Build payload
    const payload = {
      ...data,
      phones,
      emails,
    };

    setLoading(true);
    try {
      if (id) {
        await api.put(`/contact/update/${id}`, payload);
      } else {
        await api.post("/contact/create", payload);
      }
      navigate("/contacts");
    } catch (err) {
      // Show server validation / error message if available
      console.error("Save failed:", err);
      const msg = err?.response?.data?.message;
      if (msg) {
        // set generic error on top-level
        setErrors((prev) => ({ ...prev, _server: msg }));
      } else {
        setErrors((prev) => ({ ...prev, _server: "Failed to save contact. Try again." }));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 1100, mx: "auto", mt: 3, mb: 3 }}>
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
                {id ? "Edit" : "New"} contact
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
                {id ? "Edit Contact" : "Add New Contact"}
              </Typography>
            </Box>

            <Stack direction="row" spacing={1.5}>
              <Button
                variant="outlined"
                onClick={() => navigate("/contacts")}
                disabled={loading}
                sx={{
                  borderRadius: 999,
                  textTransform: "none",
                  color: "rgba(148,163,184,0.95)",
                  borderColor: "rgba(148,163,184,0.6)",
                }}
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
                {id ? "Update" : "Create"}
              </Button>
            </Stack>
          </Box>

          {errors._server && (
            <Typography color="error" variant="body2">
              {errors._server}
            </Typography>
          )}

          {/* BASIC INFO */}
          <Card
            variant="outlined"
            sx={{
              p: 2.5,
              borderRadius: 3,
              borderColor: "rgba(148,163,184,0.5)",
              backgroundColor: "rgba(15,23,42,0.9)",
            }}
          >
            <Typography variant="h6" sx={{ mb: 2, color: "rgba(226,232,240,0.98)" }}>
              Basic information
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Display Name"
                  name="display_name"
                  fullWidth
                  value={data.display_name}
                  onChange={handleChange}
                  error={Boolean(errors.display_name)}
                  helperText={errors.display_name}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  label="Given Name"
                  name="given_name"
                  fullWidth
                  value={data.given_name}
                  onChange={handleChange}
                  error={Boolean(errors.given_name)}
                  helperText={errors.given_name}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  label="Family Name"
                  name="family_name"
                  fullWidth
                  value={data.family_name}
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  label="Company"
                  name="company"
                  fullWidth
                  value={data.company}
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  label="Job Title"
                  name="job_title"
                  fullWidth
                  value={data.job_title}
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  label="Notes"
                  name="notes"
                  fullWidth
                  multiline
                  rows={3}
                  value={data.notes}
                  onChange={handleChange}
                />
              </Grid>
            </Grid>
          </Card>

          {/* PHONES */}
          <Card
            variant="outlined"
            sx={{
              p: 2.5,
              borderRadius: 3,
              borderColor: "rgba(148,163,184,0.5)",
              backgroundColor: "rgba(15,23,42,0.9)",
            }}
          >
            <Box
              sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}
            >
              <Typography variant="h6" sx={{ color: "rgba(226,232,240,0.98)" }}>
                Phone numbers
              </Typography>
              <Button
                startIcon={<Add />}
                onClick={addPhone}
                variant="contained"
                size="small"
                sx={{
                  borderRadius: 999,
                  textTransform: "none",
                  fontWeight: 600,
                }}
              >
                Add Phone
              </Button>
            </Box>

            <Grid container spacing={2}>
              {phones.map((ph, idx) => (
                <Grid item xs={12} key={`phone-${idx}`}>
                  <Card sx={{ p: 1.5, borderRadius: 2, bgcolor: "rgba(15,23,42,0.95)" }}>
                    <Grid container spacing={1.5} alignItems="center">
                      <Grid item xs={12} md={5}>
                        <TextField
                          fullWidth
                          label={`Phone ${idx + 1}`}
                          value={ph.phone_number}
                          InputProps={{
                            startAdornment: <Phone sx={{ mr: 1 }} />,
                          }}
                          onChange={(e) => updatePhone(idx, { phone_number: e.target.value })}
                        />
                      </Grid>

                      <Grid item xs={8} md={4}>
                        <TextField
                          select
                          fullWidth
                          label="Type"
                          value={ph.phone_type}
                          onChange={(e) => updatePhone(idx, { phone_type: e.target.value })}
                        >
                          {phoneTypes.map((t) => (
                            <MenuItem key={t} value={t}>
                              {t}
                            </MenuItem>
                          ))}
                        </TextField>
                      </Grid>

                      <Grid item xs={6} md={2}>
                        <FormControlLabel
                          control={
                            <Switch
                              checked={Boolean(ph.is_primary)}
                              onChange={(e) => updatePhone(idx, { is_primary: e.target.checked })}
                            />
                          }
                          label="Primary"
                          sx={{ color: "rgba(226,232,240,0.9)" }}
                        />
                      </Grid>

                      <Grid item xs={6} md={1} sx={{ textAlign: "right" }}>
                        <IconButton color="error" onClick={() => removePhone(idx)}>
                          <Delete />
                        </IconButton>
                      </Grid>
                    </Grid>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Card>

          {/* EMAILS */}
          <Card
            variant="outlined"
            sx={{
              p: 2.5,
              borderRadius: 3,
              borderColor: "rgba(148,163,184,0.5)",
              backgroundColor: "rgba(15,23,42,0.9)",
            }}
          >
            <Box
              sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}
            >
              <Typography variant="h6" sx={{ color: "rgba(226,232,240,0.98)" }}>
                Emails
              </Typography>
              <Button
                startIcon={<Add />}
                onClick={addEmail}
                variant="contained"
                size="small"
                sx={{
                  borderRadius: 999,
                  textTransform: "none",
                  fontWeight: 600,
                }}
              >
                Add Email
              </Button>
            </Box>

            <Grid container spacing={2}>
              {emails.map((em, idx) => (
                <Grid item xs={12} key={`email-${idx}`}>
                  <Card sx={{ p: 1.5, borderRadius: 2, bgcolor: "rgba(15,23,42,0.95)" }}>
                    <Grid container spacing={1.5} alignItems="center">
                      <Grid item xs={12} md={5}>
                        <TextField
                          fullWidth
                          label={`Email ${idx + 1}`}
                          value={em.email}
                          InputProps={{
                            startAdornment: <Email sx={{ mr: 1 }} />,
                          }}
                          onChange={(e) => updateEmail(idx, { email: e.target.value })}
                        />
                      </Grid>

                      <Grid item xs={8} md={4}>
                        <TextField
                          select
                          fullWidth
                          label="Type"
                          value={em.email_type}
                          onChange={(e) => updateEmail(idx, { email_type: e.target.value })}
                        >
                          {emailTypes.map((t) => (
                            <MenuItem key={t} value={t}>
                              {t}
                            </MenuItem>
                          ))}
                        </TextField>
                      </Grid>

                      <Grid item xs={6} md={2}>
                        <FormControlLabel
                          control={
                            <Switch
                              checked={Boolean(em.is_primary)}
                              onChange={(e) => updateEmail(idx, { is_primary: e.target.checked })}
                            />
                          }
                          label="Primary"
                          sx={{ color: "rgba(226,232,240,0.9)" }}
                        />
                      </Grid>

                      <Grid item xs={6} md={1} sx={{ textAlign: "right" }}>
                        <IconButton color="error" onClick={() => removeEmail(idx)}>
                          <Delete />
                        </IconButton>
                      </Grid>
                    </Grid>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Card>

          {/* Footer actions */}
          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}>
            <Button
              variant="outlined"
              onClick={() => navigate("/contacts")}
              disabled={loading}
              sx={{ borderRadius: 999, textTransform: "none" }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleSave}
              disabled={loading}
              sx={{ borderRadius: 999, textTransform: "none", fontWeight: 700 }}
            >
              {id ? "Update Contact" : "Create Contact"}
            </Button>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
}
