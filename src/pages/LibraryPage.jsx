import React from 'react';
import {
  Box, Typography, Grid, Divider, Button, Avatar,
} from '@mui/material';
import {
  VideoLibrary as VideoLibraryIcon,
  PlayArrow as PlayArrowIcon,
} from '@mui/icons-material';
import VideoCard from '../components/VideoCard';
import { videos, channels } from '../data/mockData';
import { useNavigate } from 'react-router-dom';

const PLAYLISTS = [
  { label: 'Watch Later', videos: videos.slice(0, 4), color: '#1a1a2e' },
  { label: 'Liked Videos', videos: videos.slice(4, 8), color: '#16213e' },
  { label: 'Saved Mix', videos: videos.slice(8, 12), color: '#0f3460' },
];

export default function LibraryPage() {
  const navigate = useNavigate();

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
        <Box
          sx={{
            width: 56, height: 56, borderRadius: 2,
            background: 'linear-gradient(135deg, #FF0000, #FF6B6B)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <VideoLibraryIcon sx={{ color: '#fff', fontSize: 28 }} />
        </Box>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>Library</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Your saved playlists and videos
          </Typography>
        </Box>
      </Box>

      {/* Playlists */}
      {PLAYLISTS.map((playlist) => (
        <Box key={playlist.label} sx={{ mb: 5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{playlist.label}</Typography>
            <Button
              size="small"
              sx={{ textTransform: 'none', color: 'primary.main', fontWeight: 600 }}
              onClick={() => navigate(`/${playlist.label.toLowerCase().replace(' ', '-')}`)}
            >
              See all
            </Button>
          </Box>

          {/* Playlist row: big thumbnail + list */}
          <Box sx={{ display: 'flex', gap: 3, flexWrap: { xs: 'wrap', md: 'nowrap' } }}>
            {/* Big thumbnail */}
            <Box
              onClick={() => navigate(`/video/${playlist.videos[0].id}`)}
              sx={{
                position: 'relative', flexShrink: 0, width: { xs: '100%', md: 320 },
                borderRadius: 2, overflow: 'hidden', cursor: 'pointer',
                background: playlist.color,
                '&:hover .play-overlay': { opacity: 1 },
              }}
            >
              <Box
                component="img"
                src={playlist.videos[0].thumbnail}
                alt={playlist.videos[0].title}
                sx={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', display: 'block' }}
              />
              <Box
                className="play-overlay"
                sx={{
                  position: 'absolute', inset: 0, bgcolor: 'rgba(0,0,0,0.55)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center',
                  justifyContent: 'center', opacity: 0, transition: 'opacity 0.2s',
                  gap: 1,
                }}
              >
                <PlayArrowIcon sx={{ fontSize: 52, color: '#fff' }} />
                <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                  Play all
                </Typography>
              </Box>
              <Box
                sx={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  bgcolor: 'rgba(0,0,0,0.65)', px: 1.5, py: 0.75,
                  backdropFilter: 'blur(4px)',
                }}
              >
                <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                  {playlist.videos.length} videos
                </Typography>
              </Box>
            </Box>

            {/* Video list */}
            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              {playlist.videos.map((v) => (
                <VideoCard key={v.id} video={v} horizontal />
              ))}
            </Box>
          </Box>
          <Divider sx={{ mt: 4 }} />
        </Box>
      ))}
    </Box>
  );
}
