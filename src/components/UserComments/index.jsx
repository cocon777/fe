import React, { useState, useEffect, useContext } from "react";
import {
  Typography,
  Box,
  Card,
  CardActionArea,
  CardMedia,
  CardContent,
  Divider,
  CircularProgress,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";

import AppContext from "../../AppContext";
import fetchModel from "../../lib/fetchModelData";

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

function UserComments() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { setTopBarText, advancedFeatures } = useContext(AppContext);

  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Lấy tên user để cập nhật TopBar
    fetchModel(`/api/user/${userId}`)
      .then((u) => setTopBarText(`Comments by ${u.first_name} ${u.last_name}`))
      .catch(console.error);

    // Lấy tất cả comments của user kèm thông tin ảnh
    fetchModel(`/api/user/${userId}/comments`)
      .then((data) => {
        setComments(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch user comments:", err);
        setLoading(false);
      });
  }, [userId, setTopBarText]);

  // Điều hướng tới ảnh khi click
  const handlePhotoClick = async (photoOwnerId, photoId) => {
    if (advancedFeatures) {
      // Cần biết vị trí (index) của ảnh trong danh sách ảnh của owner
      try {
        const photos = await fetchModel(`/api/photo/${photoOwnerId}`);
        const idx = photos.findIndex((p) => p._id === photoId);
        navigate(`/photos/${photoOwnerId}/${idx >= 0 ? idx : 0}`);
      } catch {
        navigate(`/photos/${photoOwnerId}`);
      }
    } else {
      navigate(`/photos/${photoOwnerId}`);
    }
  };

  if (loading) return <CircularProgress sx={{ m: 2 }} />;

  if (comments.length === 0) {
    return (
      <Typography variant="body1" sx={{ m: 2 }}>
        This user has not made any comments yet.
      </Typography>
    );
  }

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        All Comments ({comments.length})
      </Typography>
      <Divider sx={{ mb: 2 }} />

      {comments.map((item) => (
        <Card
          key={item._id}
          variant="outlined"
          sx={{ mb: 2, display: "flex", alignItems: "stretch" }}
        >
          {/* Thumbnail — click → photo detail */}
          <CardActionArea
            onClick={() => handlePhotoClick(item.photo.user_id, item.photo._id)}
            sx={{ width: 120, flexShrink: 0 }}
          >
            <PhotoThumbnail fileName={item.photo.file_name} />
          </CardActionArea>

          <Divider orientation="vertical" flexItem />

          {/* Comment text — click → photo detail */}
          <CardActionArea
            onClick={() => handlePhotoClick(item.photo.user_id, item.photo._id)}
            sx={{ flex: 1 }}
          >
            <CardContent>
              <Typography variant="caption" color="text.secondary">
                {formatDate(item.date_time)}
              </Typography>
              <Typography variant="body2" sx={{ mt: 0.5 }}>
                {item.comment}
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      ))}
    </Box>
  );
}

// Sub-component nhỏ để load ảnh bằng dynamic import
function PhotoThumbnail({ fileName }) {
  const [src, setSrc] = useState("");

  useEffect(() => {
    import(`../../images/${fileName}`)
      .then((m) => setSrc(m.default))
      .catch(() => setSrc(""));
  }, [fileName]);

  return (
    <CardMedia
      component="img"
      image={src}
      alt="photo thumbnail"
      sx={{
        width: 120,
        height: 100,
        objectFit: "cover",
        bgcolor: "#f5f5f5",
      }}
    />
  );
}

export default UserComments;
