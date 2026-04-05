import React, { useState, useEffect, useContext } from "react";
import {
  Typography,
  Card,
  CardMedia,
  CardContent,
  Box,
  Divider,
  Link,
  CircularProgress,
  Button,
  Chip,
} from "@mui/material";
import { useParams, useNavigate, Link as RouterLink } from "react-router-dom";

import "./styles.css";
import AppContext from "../../AppContext";
import fetchModel from "../../lib/fetchModelData";
import models from "../../modelData/models";

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function PhotoCard({ photo }) {
  return (
    <Card variant="outlined" sx={{ mb: 3 }}>
      <CardMedia
        component="img"
        image={require(`../../images/${photo.file_name}`)}
        alt="user photo"
        sx={{ maxHeight: 500, objectFit: "contain", bgcolor: "#f5f5f5" }}
      />
      <CardContent>
        <Typography variant="caption" color="text.secondary">
          {formatDate(photo.date_time)}
        </Typography>

        {photo.comments && photo.comments.length > 0 ? (
          <>
            <Divider sx={{ my: 1.5 }} />
            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
              Comments ({photo.comments.length})
            </Typography>
            {photo.comments.map((c) => (
              <Box
                key={c._id}
                sx={{
                  mb: 1.5,
                  p: 1.5,
                  bgcolor: "#f9f9f9",
                  borderRadius: 1,
                  border: "1px solid #e0e0e0",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    mb: 0.5,
                  }}
                >
                  <Link
                    component={RouterLink}
                    to={`/users/${c.user._id}`}
                    fontWeight="bold"
                    underline="hover"
                  >
                    {c.user.first_name} {c.user.last_name}
                  </Link>
                  <Typography variant="caption" color="text.secondary">
                    {formatDate(c.date_time)}
                  </Typography>
                </Box>
                <Typography variant="body2">{c.comment}</Typography>
              </Box>
            ))}
          </>
        ) : (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            No comments yet.
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}

function UserPhotos() {
  const { userId, photoIndex } = useParams();
  const navigate = useNavigate();
  const { setTopBarText, advancedFeatures } = useContext(AppContext);

  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(
    photoIndex !== undefined ? parseInt(photoIndex, 10) : 0,
  );

  useEffect(() => {
    // Fetch user name for TopBar
    fetchModel(`/user/${userId}`)
      .then((u) => setTopBarText(`Photos of ${u.first_name} ${u.last_name}`))
      .catch(() => {
        const u = models.userModel(userId);
        if (u) setTopBarText(`Photos of ${u.first_name} ${u.last_name}`);
      });

    // Fetch photos
    fetchModel(`/photosOfUser/${userId}`)
      .then((data) => {
        setPhotos(data);
        setLoading(false);
      })
      .catch(() => {
        setPhotos(models.photoOfUserModel(userId));
        setLoading(false);
      });
  }, [userId, setTopBarText]);

  useEffect(() => {
    setCurrentIndex(photoIndex !== undefined ? parseInt(photoIndex, 10) : 0);
  }, [photoIndex]);

  if (loading) return <CircularProgress sx={{ m: 2 }} />;

  if (!photos || photos.length === 0) {
    return (
      <Typography variant="body1" sx={{ m: 2 }}>
        This user has no photos.
      </Typography>
    );
  }

  // Extra Credit: Stepper mode
  if (advancedFeatures) {
    const safeIndex = Math.max(0, Math.min(currentIndex, photos.length - 1));
    const photo = photos[safeIndex];

    return (
      <Box sx={{ p: 2 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2,
          }}
        >
          <Button
            variant="outlined"
            onClick={() => navigate(`/photos/${userId}/${safeIndex - 1}`)}
            disabled={safeIndex === 0}
          >
            ← Previous
          </Button>

          <Chip
            label={`${safeIndex + 1} / ${photos.length}`}
            color="primary"
            variant="outlined"
          />

          <Button
            variant="outlined"
            onClick={() => navigate(`/photos/${userId}/${safeIndex + 1}`)}
            disabled={safeIndex === photos.length - 1}
          >
            Next →
          </Button>
        </Box>

        <PhotoCard photo={photo} />
      </Box>
    );
  }

  // Normal mode: all photos
  return (
    <Box sx={{ p: 2 }}>
      {photos.map((photo) => (
        <PhotoCard key={photo._id} photo={photo} />
      ))}
    </Box>
  );
}

export default UserPhotos;
