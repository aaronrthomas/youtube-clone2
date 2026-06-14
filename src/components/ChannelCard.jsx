import React, { useState } from 'react';
import { Box, Avatar, Typography, Button, Chip, useTheme } from '@mui/material';
import { CheckCircle as VerifiedIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { stringToGradient } from '../utils/helpers';

export default function ChannelCard({ channel }) {
  const navigate = useNavigate();
  const theme = useTheme();
  const [subscribed, setSubscribed] = useState(false);

  return (
    <Box
      id={`channel-card-${channel.id}`}
      onClick={() => navigate(`/channel/${channel.id}`)}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 1.5,
        p: 3,
        borderRadius: 3,
        cursor: 'pointer',
        bgcolor: theme.palette.mode === 'dark' ? '#1a1a1a' : '#f8f8f8',
        border: `1px solid ${theme.palette.divider}`,
        transition: 'all 0.25s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: theme.palette.mode === 'dark'
            ? '0 12px 40px rgba(0,0,0,0.5)'
            : '0 8px 24px rgba(0,0,0,0.12)',
          borderColor: theme.palette.primary.main,
        },
      }}
    >
      <Avatar
        src={channel.avatar}
        alt={channel.name}
        sx={{ width: 80, height: 80, background: stringToGradient(channel.name) }}
      />
      <Box sx={{ textAlign: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
            {channel.name}
          </Typography>
          {channel.verified && <VerifiedIcon sx={{ fontSize: 16, color: 'text.secondary' }} />}
        </Box>
        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
          {channel.handle}
        </Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.5 }}>
          {channel.subscribers} subscribers
        </Typography>
      </Box>
      <Button
        id={`subscribe-btn-${channel.id}`}
        variant={subscribed ? 'outlined' : 'contained'}
        size="small"
        color="primary"
        onClick={(e) => {
          e.stopPropagation();
          setSubscribed((s) => !s);
        }}
        sx={{
          borderRadius: '20px',
          textTransform: 'none',
          fontWeight: 600,
          bgcolor: subscribed ? 'transparent' : '#FF0000',
          '&:hover': { bgcolor: subscribed ? 'transparent' : '#CC0000' },
        }}
      >
        {subscribed ? 'Subscribed' : 'Subscribe'}
      </Button>
    </Box>
  );
}
