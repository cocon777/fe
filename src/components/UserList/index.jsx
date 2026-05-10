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
  Box,
  Chip,
  Tooltip,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

function UserList() {
  const [users, setUsers] = useState([]);
  const [statsMap, setStatsMap] = useState({}); // { userId: { photo_count, comment_count } }
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const userId = location.pathname.split("/")[2];

  useEffect(() => {
    Promise.all([
      fetchModel("/api/user/list"),
      fetchModel("/api/user/activity-stats"),
    ])
      .then(([usersData, statsData]) => {
        setUsers(usersData);

        // Chuyển mảng stats thành map { _id → { photo_count, comment_count } }
        const map = {};
        statsData.forEach((s) => {
          map[s._id] = {
            photo_count: s.photo_count,
            comment_count: s.comment_count,
          };
        });
        setStatsMap(map);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch user list or stats:", err);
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
        {users.map((user) => {
          const stats = statsMap[user._id] || {
            photo_count: 0,
            comment_count: 0,
          };
          const isActive = user._id === userId;

          return (
            <React.Fragment key={user._id}>
              <Paper
                elevation={isActive ? 6 : 2}
                sx={{
                  m: 1,
                  borderRadius: 2,
                  overflow: "hidden",
                  transition: "0.2s",
                  backgroundColor: isActive ? "#1976d2" : "white",
                  color: isActive ? "white" : "black",
                  "&:hover": { transform: "scale(1.02)" },
                }}
              >
                <ListItem disablePadding>
                  <ListItemButton
                    onClick={() => navigate(`/users/${user._id}`)}
                    sx={{ flex: 1 }}
                  >
                    <ListItemText
                      primary={`${user.first_name} ${user.last_name}`}
                    />
                  </ListItemButton>

                  {/* Count bubbles */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.5,
                      pr: 1,
                    }}
                  >
                    {/* Green — photo count */}
                    <Tooltip title="Photos" arrow>
                      <Chip
                        label={stats.photo_count}
                        size="small"
                        onClick={() => navigate(`/photos/${user._id}`)}
                        sx={{
                          backgroundColor: "#4caf50",
                          color: "white",
                          fontWeight: "bold",
                          cursor: "pointer",
                          minWidth: 32,
                          "& .MuiChip-label": { px: 1 },
                        }}
                      />
                    </Tooltip>

                    {/* Red — comment count (clickable → /comments/:userId) */}
                    <Tooltip title="Comments authored" arrow>
                      <Chip
                        label={stats.comment_count}
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/comments/${user._id}`);
                        }}
                        sx={{
                          backgroundColor: "#f44336",
                          color: "white",
                          fontWeight: "bold",
                          cursor: "pointer",
                          minWidth: 32,
                          "& .MuiChip-label": { px: 1 },
                        }}
                      />
                    </Tooltip>
                  </Box>
                </ListItem>
              </Paper>
            </React.Fragment>
          );
        })}
      </List>
    </div>
  );
}

export default UserList;
