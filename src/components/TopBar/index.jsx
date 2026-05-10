import React, { useContext } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Checkbox,
  FormControlLabel,
  Box,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import AppContext from "../../AppContext";

const BASE_URL = "http://localhost:8081";

function TopBar() {
  const {
    topBarText,
    advancedFeatures,
    setAdvancedFeatures,
    loggedInUser,
    setLoggedInUser,
  } = useContext(AppContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await fetch(`${BASE_URL}/admin/logout`, {
      method: "POST",
      credentials: "include",
    });
    setLoggedInUser(null);
    navigate("/login");
  };

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h5" color="inherit" fontWeight="bold">
          React PhotoShare App
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {topBarText && (
            <Typography variant="h6" color="inherit">
              {topBarText}
            </Typography>
          )}

          {loggedInUser ? (
            <>
              <Typography color="inherit">
                Hi {loggedInUser.first_name}
              </Typography>

              {/* Problem 3 — nút Add Photo */}
              <Button
                variant="outlined"
                color="inherit"
                size="small"
                component="label" // dùng label để mở file picker
              >
                Add Photo
                <input
                  hidden
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (!file) return;
                    const form = new FormData();
                    form.append("photo", file);
                    fetch(`${BASE_URL}/api/photo/new`, {
                      method: "POST",
                      credentials: "include",
                      body: form,
                    })
                      .then((r) => r.json())
                      .then(() => navigate(`/photos/${loggedInUser._id}`))
                      .catch(console.error);
                    e.target.value = ""; // reset để pick lại cùng file nếu cần
                  }}
                />
              </Button>

              <Button
                variant="outlined"
                color="inherit"
                size="small"
                onClick={handleLogout}
              >
                Logout
              </Button>
            </>
          ) : (
            <Typography color="inherit">Please Login</Typography>
          )}

          <FormControlLabel
            control={
              <Checkbox
                checked={advancedFeatures}
                onChange={(e) => setAdvancedFeatures(e.target.checked)}
                sx={{ color: "white", "&.Mui-checked": { color: "white" } }}
              />
            }
            label={
              <Typography variant="body2" color="inherit">
                Enable Advanced Features
              </Typography>
            }
          />
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
