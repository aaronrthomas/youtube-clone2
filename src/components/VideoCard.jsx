import React, { useState } from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Avatar,
  Skeleton,
  Chip,
  useTheme,
} from '@mui/material';
import { CheckCircle as VerifiedIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { truncate } from '../utils/helpers';
import { getChannelById } from '../data/mockData';

function DurationBadge({ duration }) {
  return (
    <Box
      sx={{
        position: 'absolute',
        bottom: 6,
        right: 6,
        bgcolor: 'rgba(0,0,0,0.85)',
        color: '#fff',
        px: 0.75,
        py: 0.25,
        borderRadius: 1,
        fontSize: '0.75rem',
        fontWeight: 700,
        lineHeight: 1.4,
        backdropFilter: 'blur(4px)',
      }}
    >
      {duration}
    </Box>
  );
}

export default function VideoCard({ video, horizontal = false }) {
  const navigate = useNavigate();
  const theme = useTheme();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [hovered, setHovered] = useState(false);

  const channel = getChannelById(video.channelId);

  const handleClick = () => navigate(`/video/${video.id}`);
  const handleChannelClick = (e) => {
    e.stopPropagation();
    navigate(`/channel/${video.channelId}`);
  };

  if (horizontal) {
    return (
      <Box
        id={`video-card-${video.id}`}
        onClick={handleClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        sx={{
          display: 'flex',
          gap: 1.5,
          cursor: 'pointer',
          borderRadius: 2,
          p: 1,
          transition: 'background 0.2s',
          '&:hover': { bgcolor: theme.palette.mode === 'dark' ? '#ffffff0d' : '#0000000a' },
        }}
      >
        <Box sx={{ position: 'relative', flexShrink: 0, width: 168, height: 94, borderRadius: 1.5, overflow: 'hidden' }}>
          {!imgLoaded && <Skeleton variant="rectangular" width={168} height={94} animation="wave" />}
          <Box
            component="img"
            src={video.thumbnail}
            alt={video.title}
            onLoad={() => setImgLoaded(true)}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: imgLoaded ? 'block' : 'none',
              transform: hovered ? 'scale(1.04)' : 'scale(1)',
              transition: 'transform 0.3s ease',
            }}
          />
          <DurationBadge duration={video.duration} />
        </Box>
        <Box sx={{ flex: 1, overflow: 'hidden' }}>
          <Typography
            variant="body2"
            sx={{
              fontWeight: 600,
              color: 'text.primary',
              mb: 0.5,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              lineHeight: 1.4,
            }}
          >
            {video.title}
          </Typography>
          <Typography
            variant="caption"
            sx={{ color: 'text.secondary', display: 'block', cursor: 'pointer', '&:hover': { color: 'text.primary' } }}
            onClick={handleChannelClick}
          >
            {video.channel}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {video.views} views · {video.uploadTime}
          </Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Card
      id={`video-card-${video.id}`}
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      elevation={0}
      sx={{
        bgcolor: 'transparent',
        cursor: 'pointer',
        borderRadius: 2,
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        '&:hover': {
          boxShadow: theme.palette.mode === 'dark'
            ? '0 8px 32px rgba(0,0,0,0.6)'
            : '0 8px 24px rgba(0,0,0,0.15)',
        },
      }}
    >
      {/* Thumbnail */}
      <Box sx={{ position: 'relative', borderRadius: 2, overflow: 'hidden', aspectRatio: '16/9', bgcolor: '#1a1a1a' }}>
        {!imgLoaded && (
          <Skeleton variant="rectangular" width="100%" height="100%" animation="wave" sx={{ position: 'absolute', top: 0 }} />
        )}
        <Box
          component="img"
          src={video.thumbnail}
          alt={video.title}
          onLoad={() => setImgLoaded(true)}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: imgLoaded ? 'block' : 'none',
            transform: hovered ? 'scale(1.04)' : 'scale(1)',
            transition: 'transform 0.4s ease',
          }}
        />
        <DurationBadge duration={video.duration} />
      </Box>

      {/* Content */}
      <CardContent sx={{ px: 0.5, pt: 1.5, pb: '12px !important' }}>
        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <Avatar
            src={video.channelAvatar}
            alt={video.channel}
            onClick={handleChannelClick}
            sx={{ width: 36, height: 36, cursor: 'pointer', flexShrink: 0, mt: 0.25 }}
          />
          <Box sx={{ flex: 1, overflow: 'hidden' }}>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 600,
                color: 'text.primary',
                lineHeight: 1.4,
                mb: 0.5,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {video.title}
            </Typography>
            <Box
              sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.25, cursor: 'pointer' }}
              onClick={handleChannelClick}
            >
              <Typography variant="caption" sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}>
                {video.channel}
              </Typography>
              {channel?.verified && (
                <VerifiedIcon sx={{ fontSize: 13, color: 'text.secondary' }} />
              )}
            </Box>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {video.views} views · {video.uploadTime}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
