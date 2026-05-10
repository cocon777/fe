import React, { useState, useContext } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Divider,
  Alert,
  Paper,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import AppContext from "../../AppContext";

const BASE_URL = "http://localhost:8081";

function LoginRegister() {
  const { setLoggedInUser } = useContext(AppContext);
  const navigate = useNavigate();

  // ── Login state ──
  const [loginName, setLoginName] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // ── Register state ──
  const [reg, setReg] = useState({
    login_name: "",
    password: "",
    confirm_password: "",
    first_name: "",
    last_name: "",
    location: "",
    description: "",
    occupation: "",
  });
  const [regError, setRegError] = useState("");
  const [regSuccess, setRegSuccess] = useState("");

  // ── Handlers ──
  const handleLogin = async () => {
    setLoginError("");
    try {
      const res = await fetch(`${BASE_URL}/admin/login`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          login_name: loginName,
          password: loginPassword,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        setLoginError(err.error || "Login failed");
        return;
      }
      const user = await res.json();
      setLoggedInUser(user);
      navigate(`/users/${user._id}`);
    } catch {
      setLoginError("Network error");
    }
  };

  const handleRegChange = (e) =>
    setReg((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleRegister = async () => {
    setRegError("");
    setRegSuccess("");

    if (reg.password !== reg.confirm_password) {
      setRegError("Passwords do not match");
      return;
    }

    try {
      const res = await fetch(`${BASE_URL}/api/user`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          login_name: reg.login_name,
          password: reg.password,
          first_name: reg.first_name,
          last_name: reg.last_name,
          location: reg.location,
          description: reg.description,
          occupation: reg.occupation,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        setRegError(err.error || "Registration failed");
        return;
      }
      setRegSuccess("Registration successful! You can now log in.");
      setReg({
        login_name: "",
        password: "",
        confirm_password: "",
        first_name: "",
        last_name: "",
        location: "",
        description: "",
        occupation: "",
      });
    } catch {
      setRegError("Network error");
    }
  };

  return (
    <Box sx={{ maxWidth: 480, mx: "auto", mt: 4, p: 2 }}>
      {/* ── LOGIN ── */}
      <Paper variant="outlined" sx={{ p: 3, mb: 4 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Login
        </Typography>
        {loginError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {loginError}
          </Alert>
        )}

        <TextField
          label="Login Name"
          fullWidth
          margin="normal"
          value={loginName}
          onChange={(e) => setLoginName(e.target.value)}
        />
        <TextField
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          value={loginPassword}
          onChange={(e) => setLoginPassword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
        />

        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 2 }}
          onClick={handleLogin}
        >
          Login
        </Button>
      </Paper>

      <Divider sx={{ mb: 4 }}>OR</Divider>

      {/* ── REGISTER ── */}
      <Paper variant="outlined" sx={{ p: 3 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Register
        </Typography>
        {regError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {regError}
          </Alert>
        )}
        {regSuccess && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {regSuccess}
          </Alert>
        )}

        {[
          { name: "login_name", label: "Login Name *" },
          { name: "password", label: "Password *", type: "password" },
          {
            name: "confirm_password",
            label: "Confirm Password *",
            type: "password",
          },
          { name: "first_name", label: "First Name *" },
          { name: "last_name", label: "Last Name *" },
          { name: "location", label: "Location" },
          { name: "description", label: "Description" },
          { name: "occupation", label: "Occupation" },
        ].map((field) => (
          <TextField
            key={field.name}
            name={field.name}
            label={field.label}
            type={field.type || "text"}
            fullWidth
            margin="normal"
            value={reg[field.name]}
            onChange={handleRegChange}
          />
        ))}

        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 2 }}
          onClick={handleRegister}
        >
          Register Me
        </Button>
      </Paper>
    </Box>
  );
}

export default LoginRegister;
