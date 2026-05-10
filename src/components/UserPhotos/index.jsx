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
  TextField,
} from "@mui/material";
import { useParams, useNavigate, Link as RouterLink } from "react-router-dom";
import AppContext from "../../AppContext";
import fetchModel from "../../lib/fetchModelData";

const BASE_URL = "http://localhost:8081";

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function PhotoCard({ photo, onCommentAdded }) {
  const [imgSrc, setImgSrc] = useState("");
  const [commentText, setCommentText] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    // Thử load từ /images (ảnh upload mới)
    const serverUrl = `${BASE_URL}/images/${photo.file_name}`;
    fetch(serverUrl, { credentials: "include" })
      .then((r) => {
        if (r.ok) {
          setImgSrc(serverUrl);
          return;
        }
        // Fallback: ảnh tĩnh từ React bundle (ảnh seed cũ)
        import(`../../images/${photo.file_name}`)
          .then((m) => setImgSrc(m.default))
          .catch(() => setImgSrc(""));
      })
      .catch(() => {
        import(`../../images/${photo.file_name}`)
          .then((m) => setImgSrc(m.default))
          .catch(() => setImgSrc(""));
      });
  }, [photo.file_name]);

  const handleAddComment = async () => {
    setError("");
    if (!commentText.trim()) {
      setError("Comment cannot be empty");
      return;
    }
    try {
      const res = await fetch(
        `${BASE_URL}/api/photo/commentsOfPhoto/${photo._id}`,
        {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ comment: commentText }),
        },
      );
      if (!res.ok) {
        const err = await res.json();
        setError(err.error || "Failed to add comment");
        return;
      }
      setCommentText("");
      onCommentAdded(); // reload photos từ parent
    } catch {
      setError("Network error");
    }
  };

  return (
    <Card variant="outlined" sx={{ mb: 3 }}>
      <CardMedia
        component="img"
        image={imgSrc}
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

        {/* ── ADD COMMENT ── */}
        <Divider sx={{ my: 1.5 }} />
        <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
          Add a comment
        </Typography>
        {error && (
          <Typography color="error" variant="caption">
            {error}
          </Typography>
        )}
        <Box sx={{ display: "flex", gap: 1, mt: 0.5 }}>
          <TextField
            size="small"
            fullWidth
            placeholder="Write a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAddComment()}
          />
          <Button variant="contained" size="small" onClick={handleAddComment}>
            Post
          </Button>
        </Box>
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

  const loadPhotos = () => {
    fetchModel(`/api/photo/${userId}`)
      .then((data) => {
        setPhotos(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchModel(`/api/user/${userId}`)
      .then((u) => setTopBarText(`Photos of ${u.first_name} ${u.last_name}`))
      .catch(console.error);
    loadPhotos();
  }, [userId, setTopBarText]);

  useEffect(() => {
    setCurrentIndex(photoIndex !== undefined ? parseInt(photoIndex, 10) : 0);
  }, [photoIndex]);

  if (loading) return <CircularProgress sx={{ m: 2 }} />;
  if (!photos || photos.length === 0)
    return (
      <Typography variant="body1" sx={{ m: 2 }}>
        This user has no photos.
      </Typography>
    );

  if (advancedFeatures) {
    const safeIndex = Math.max(0, Math.min(currentIndex, photos.length - 1));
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
        <PhotoCard photo={photos[safeIndex]} onCommentAdded={loadPhotos} />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 2 }}>
      {photos.map((photo) => (
        <PhotoCard key={photo._id} photo={photo} onCommentAdded={loadPhotos} />
      ))}
    </Box>
  );
}

export default UserPhotos;
