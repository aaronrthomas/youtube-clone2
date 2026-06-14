import React from 'react';
import { Box, Typography } from '@mui/material';
import { PlayCircle as PlayCircleIcon } from '@mui/icons-material';

export default function VideoPlayer({ videoId, title }) {
  // Using YouTube's nocookie embed for privacy
  return (
    <Box
      sx={{
        width: '100%',
        borderRadius: 2,
        overflow: 'hidden',
        bgcolor: '#000',
        position: 'relative',
        aspectRatio: '16/9',
      }}
    >
      {videoId ? (
        <Box
          component="iframe"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          sx={{
            width: '100%',
            height: '100%',
            border: 'none',
          }}
        />
      ) : (
        // Fallback placeholder if no real YouTube ID
        <Box
          sx={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: '#111',
            gap: 2,
            minHeight: 360,
          }}
        >
          <PlayCircleIcon sx={{ fontSize: 80, color: '#FF0000', opacity: 0.9 }} />
          <Typography
            variant="h6"
            sx={{
              color: '#fff',
              textAlign: 'center',
              px: 4,
              maxWidth: 500,
              fontWeight: 600,
            }}
          >
            {title}
          </Typography>
          <Typography variant="body2" sx={{ color: '#aaa' }}>
            Video playback simulated — connect a real YouTube embed ID to watch
          </Typography>
        </Box>
      )}
    </Box>
  );
}
