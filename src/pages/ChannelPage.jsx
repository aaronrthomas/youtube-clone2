import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Avatar,
  Button,
  Grid,
  Tab,
  Tabs,
  Divider,
  useTheme,
} from '@mui/material';
import {
  CheckCircle as VerifiedIcon,
  NotificationsActive as BellIcon,
} from '@mui/icons-material';
import VideoCard from '../components/VideoCard';
import { VideoGridSkeleton } from '../components/Loader';
import { getChannelById, getVideosByChannel } from '../data/mockData';
import { stringToGradient } from '../utils/helpers';

export default function ChannelPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();

  const [channel, setChannel] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [subscribed, setSubscribed] = useState(false);
  const [tab, setTab] = useState(0);

  useEffect(() => {
    setLoading(true);
    window.scrollTo({ top: 0 });
    const timer = setTimeout(() => {
      const ch = getChannelById(id);
      if (!ch) { navigate('/'); return; }
      setChannel(ch);
      setVideos(getVideosByChannel(id));
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [id]);

  if (loading || !channel) {
    return (
      <Box>
        <Box sx={{ height: 200, bgcolor: '#1a1a1a', borderRadius: 2, mb: 2 }} />
        <VideoGridSkeleton count={6} />
      </Box>
    );
  }

  return (
    <Box>
      {/* Banner */}
      <Box
        sx={{
          width: '100%',
          height: { xs: 120, sm: 180, md: 220 },
          borderRadius: 2,
          overflow: 'hidden',
          mb: 3,
          background: stringToGradient(channel.name),
          position: 'relative',
        }}
      >
        <Box
          component="img"
          src={channel.banner}
          alt={`${channel.name} banner`}
          sx={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7 }}
          onError={(e) => { e.target.style.display = 'none'; }}
        />
      </Box>

      {/* Channel header */}
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 3, mb: 3, flexWrap: 'wrap' }}>
        <Avatar
          src={channel.avatar}
          alt={channel.name}
          sx={{
            width: { xs: 72, md: 96 },
            height: { xs: 72, md: 96 },
            border: `3px solid ${theme.palette.background.default}`,
            background: stringToGradient(channel.name),
            fontSize: '2rem',
            fontWeight: 700,
          }}
        >
          {channel.name[0]}
        </Avatar>
        <Box sx={{ flex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              {channel.name}
            </Typography>
            {channel.verified && (
              <VerifiedIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
            )}
          </Box>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 0.5 }}>
            {channel.handle} · {channel.subscribers} subscribers · {channel.videoCount} videos
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: 'text.secondary', maxWidth: 600, mb: 1.5, display: { xs: 'none', sm: 'block' } }}
          >
            {channel.description}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1.5 }}>
            <Button
              id={`channel-subscribe-btn-${channel.id}`}
              variant={subscribed ? 'outlined' : 'contained'}
              onClick={() => setSubscribed((s) => !s)}
              sx={{
                borderRadius: '20px',
                textTransform: 'none',
                fontWeight: 700,
                bgcolor: subscribed ? 'transparent' : '#FF0000',
                '&:hover': { bgcolor: subscribed ? 'transparent' : '#CC0000' },
              }}
              startIcon={subscribed ? <BellIcon /> : null}
            >
              {subscribed ? 'Subscribed' : 'Subscribe'}
            </Button>
          </Box>
        </Box>
      </Box>

      <Divider sx={{ mb: 0 }} />

      {/* Tabs */}
      <Tabs
        value={tab}
        onChange={(_, v) => setTab(v)}
        sx={{ mb: 3, borderBottom: `1px solid ${theme.palette.divider}` }}
        TabIndicatorProps={{ style: { backgroundColor: theme.palette.text.primary } }}
      >
        {['Videos', 'Shorts', 'Playlists', 'About'].map((label) => (
          <Tab
            key={label}
            label={label}
            sx={{
              textTransform: 'none',
              fontWeight: 600,
              color: 'text.secondary',
              '&.Mui-selected': { color: 'text.primary' },
            }}
          />
        ))}
      </Tabs>

      {/* Videos tab */}
      {tab === 0 && (
        videos.length > 0 ? (
          <Grid container spacing={2}>
            {videos.map((video) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={video.id}>
                <VideoCard video={video} />
              </Grid>
            ))}
          </Grid>
        ) : (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" sx={{ color: 'text.secondary' }}>
              This channel has no videos yet
            </Typography>
          </Box>
        )
      )}

      {/* Other tabs placeholder */}
      {tab !== 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" sx={{ color: 'text.secondary' }}>
            This section is coming soon
          </Typography>
        </Box>
      )}
    </Box>
  );
}
