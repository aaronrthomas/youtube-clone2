import React, { useState } from 'react';
import {
  Box, Typography, Grid, Button, Chip,
  Divider, ToggleButtonGroup, ToggleButton,
} from '@mui/material';
import {
  ThumbUp as ThumbUpIcon,
  GridView as GridViewIcon,
  ViewList as ListViewIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import VideoCard from '../components/VideoCard';
import { videos } from '../data/mockData';

// Pre-seed some "liked" videos
const likedVideos = videos.filter((_, i) => [0, 2, 4, 5, 7, 9, 11, 13, 15].includes(i));

export default function LikedVideosPage() {
  const navigate = useNavigate();
  const [view, setView] = useState('grid');
  const [liked, setLiked] = useState(likedVideos);

  const totalViews = liked.reduce((acc, v) => {
    const n = parseFloat(v.views) * (v.views.includes('M') ? 1e6 : v.views.includes('K') ? 1e3 : 1);
    return acc + n;
  }, 0);

  const unlike = (id) => setLiked((prev) => prev.filter((v) => v.id !== id));

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', gap: 3, mb: 5, flexWrap: { xs: 'wrap', md: 'nowrap' } }}>
        {/* Playlist card */}
        <Box
          sx={{
            flexShrink: 0, width: { xs: '100%', md: 280 }, borderRadius: 3,
            background: 'linear-gradient(160deg, #4a1942 0%, #7b2d8b 50%, #9c27b0 100%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            justifyContent: 'center', p: 3, gap: 1.5, minHeight: 200,
          }}
        >
          <ThumbUpIcon sx={{ fontSize: 56, color: '#fff', opacity: 0.9 }} />
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>Liked Videos</Typography>
          <Chip
            label={`${liked.length} videos`}
            size="small"
            sx={{ bgcolor: 'rgba(255,255,255,0.15)', color: '#fff', fontWeight: 600 }}
          />
        </Box>

        {/* Info + actions */}
        <Box sx={{ flex: 1 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>Liked Videos</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
            {liked.length} videos · Private
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
            All the videos you've given a 👍 to, collected in one place.
          </Typography>
          <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              onClick={() => liked.length && navigate(`/video/${liked[0].id}`)}
              sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 700, bgcolor: '#FF0000', '&:hover': { bgcolor: '#CC0000' } }}
            >
              Play all
            </Button>
            <ToggleButtonGroup
              value={view}
              exclusive
              onChange={(_, v) => v && setView(v)}
              size="small"
              sx={{ '& .MuiToggleButton-root': { borderRadius: 1.5, textTransform: 'none' } }}
            >
              <ToggleButton value="grid" id="liked-grid-view">
                <GridViewIcon fontSize="small" />
              </ToggleButton>
              <ToggleButton value="list" id="liked-list-view">
                <ListViewIcon fontSize="small" />
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>
        </Box>
      </Box>

      <Divider sx={{ mb: 3 }} />

      {liked.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 12 }}>
          <ThumbUpIcon sx={{ fontSize: 72, color: 'text.secondary', mb: 2, opacity: 0.4 }} />
          <Typography variant="h5" sx={{ color: 'text.secondary', mb: 1 }}>No liked videos</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Like any video and it will appear here
          </Typography>
          <Button
            variant="contained"
            onClick={() => navigate('/')}
            sx={{ mt: 3, borderRadius: 2, textTransform: 'none', fontWeight: 700, bgcolor: '#FF0000', '&:hover': { bgcolor: '#CC0000' } }}
          >
            Browse videos
          </Button>
        </Box>
      ) : view === 'grid' ? (
        <Grid container spacing={2}>
          {liked.map((v) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={v.id}>
              <VideoCard video={v} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          {liked.map((v) => (
            <VideoCard key={v.id} video={v} horizontal />
          ))}
        </Box>
      )}
    </Box>
  );
}
