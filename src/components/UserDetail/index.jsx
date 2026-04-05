import React, { useState, useEffect, useContext } from "react";
import {
  Typography,
  Card,
  CardContent,
  Button,
  Divider,
  CircularProgress,
  Box,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";

import "./styles.css";
import AppContext from "../../AppContext";
import fetchModel from "../../lib/fetchModelData";
import models from "../../modelData/models";

function UserDetail() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { setTopBarText } = useContext(AppContext);

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchModel(`/user/${userId}`)
      .then((data) => {
        setUser(data);
        setTopBarText(`${data.first_name} ${data.last_name}`);
        setLoading(false);
      })
      .catch(() => {
        // Fallback to local model data
        const data = models.userModel(userId);
        setUser(data);
        if (data) setTopBarText(`${data.first_name} ${data.last_name}`);
        setLoading(false);
      });
  }, [userId, setTopBarText]);

  if (loading) return <CircularProgress sx={{ m: 2 }} />;

  if (!user) {
    return (
      <Typography variant="body1" color="error" sx={{ m: 2 }}>
        User not found.
      </Typography>
    );
  }

  return (
    <Card variant="outlined" sx={{ m: 2 }}>
      <CardContent>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          {user.first_name} {user.last_name}
        </Typography>

        <Divider sx={{ mb: 2 }} />

        <Typography variant="body1" gutterBottom>
          <strong>Location:</strong> {user.location}
        </Typography>
        <Typography variant="body1" gutterBottom>
          <strong>Occupation:</strong> {user.occupation}
        </Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          <strong>About:</strong> {user.description}
        </Typography>

        <Button
          variant="contained"
          onClick={() => navigate(`/photos/${user._id}`)}
        >
          View Photos
        </Button>
      </CardContent>
    </Card>
  );
}

export default UserDetail;
