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
import UserComments from "./components/UserComments"; // ← extra
import LoginRegister from "./components/LoginRegister"; // ← FINAL

const App = () => {
  const [topBarText, setTopBarText] = useState("");
  const [advancedFeatures, setAdvancedFeatures] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState(null); // ← FINAL

  return (
    <AppContext.Provider
      value={{
        topBarText,
        setTopBarText,
        advancedFeatures,
        setAdvancedFeatures,
        loggedInUser,
        setLoggedInUser, // ← FINAL
      }}
    >
      <Router>
        <div>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TopBar />
            </Grid>
            <div className="main-topbar-buffer" />

            {/* Sidebar chỉ hiện khi đã login */}
            {loggedInUser && (
              <Grid item sm={3}>
                <Paper className="main-grid-item">
                  <UserList />
                </Paper>
              </Grid>
            )}

            <Grid item sm={loggedInUser ? 9 : 12}>
              <Paper className="main-grid-item">
                <Routes>
                  {/* Nếu chưa login → mọi route --> LoginRegister */}
                  {!loggedInUser ? (
                    <>
                      <Route path="/login" element={<LoginRegister />} />
                      <Route
                        path="*"
                        element={<Navigate to="/login" replace />}
                      />
                    </>
                  ) : (
                    <>
                      <Route
                        path="/"
                        element={<Navigate to="/users" replace />}
                      />
                      <Route path="/users" element={<UserList />} />
                      <Route path="/users/:userId" element={<UserDetail />} />
                      <Route path="/photos/:userId" element={<UserPhotos />} />
                      <Route
                        path="/photos/:userId/:photoIndex"
                        element={<UserPhotos />}
                      />
                      <Route
                        path="/comments/:userId"
                        element={<UserComments />}
                      />
                      <Route
                        path="*"
                        element={<Navigate to="/users" replace />}
                      />
                    </>
                  )}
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
