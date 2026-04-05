import React, { useState, useEffect } from "react";
import {
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
  CircularProgress,
  Paper,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";
import models from "../../modelData/models";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const userId = location.pathname.split("/")[2];
  useEffect(() => {
    fetchModel("/user/list")
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => {
        // Fallback to local model data if server not running
        setUsers(models.userListModel());
        setLoading(false);
      });
  }, []);

  if (loading) return <CircularProgress sx={{ m: 2 }} />;

  return (
    <div>
      <Typography variant="h6" sx={{ px: 1, pt: 1, fontWeight: "bold" }}>
        Users
      </Typography>
      <Divider />
      <List component="nav" disablePadding>
        {users.map((user) => (
          <React.Fragment key={user._id}>
            <Paper
              elevation={user._id === userId ? 6 : 2}
              sx={{
                m: 1,
                borderRadius: 2,
                overflow: "hidden",
                transition: "0.2s",
                backgroundColor: user._id === userId ? "#1976d2" : "white",
                color: user._id === userId ? "white" : "black",
                "&:hover": {
                  transform: "scale(1.02)",
                },
              }}
            >
              <ListItem disablePadding>
                <ListItemButton onClick={() => navigate(`/users/${user._id}`)}>
                  <ListItemText
                    primary={`${user.first_name} ${user.last_name}`}
                  />
                </ListItemButton>
              </ListItem>
            </Paper>
          </React.Fragment>
        ))}
      </List>
    </div>
  );
}

export default UserList;
