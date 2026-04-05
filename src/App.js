import "./App.css";

import React, { useState } from "react";
import { Grid, Paper } from "@mui/material";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";

import AppContext from "./AppContext";
import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";

const App = () => {
  const [topBarText, setTopBarText] = useState("");
  const [advancedFeatures, setAdvancedFeatures] = useState(false);

  return (
    <AppContext.Provider
      value={{
        topBarText,
        setTopBarText,
        advancedFeatures,
        setAdvancedFeatures,
      }}
    >
      <Router>
        <div>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TopBar />
            </Grid>
            <div className="main-topbar-buffer" />
            <Grid item sm={3}>
              <Paper className="main-grid-item">
                <UserList />
              </Paper>
            </Grid>
            <Grid item sm={9}>
              <Paper className="main-grid-item">
                <Routes>
                  <Route path="/" element={<Navigate to="/users" replace />} />
                  <Route path="/users" element={<UserList />} />
                  <Route path="/users/:userId" element={<UserDetail />} />
                  <Route path="/photos/:userId" element={<UserPhotos />} />
                  <Route
                    path="/photos/:userId/:photoIndex"
                    element={<UserPhotos />}
                  />
                </Routes>
              </Paper>
            </Grid>
          </Grid>
        </div>
      </Router>
    </AppContext.Provider>
  );
};

export default App;
