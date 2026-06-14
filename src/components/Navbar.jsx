import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  IconButton,
  InputBase,
  Box,
  Avatar,
  Tooltip,
  Typography,
  Badge,
  useTheme,
  alpha,
} from '@mui/material';
import {
  Search as SearchIcon,
  Mic as MicIcon,
  VideoCall as VideoCallIcon,
  Notifications as NotificationsIcon,
  Menu as MenuIcon,
  YouTube as YouTubeIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

export default function Navbar({ onMenuToggle, isDark, onThemeToggle }) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const navigate = useNavigate();
  const theme = useTheme();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: theme.palette.background.default,
        borderBottom: `1px solid ${theme.palette.divider}`,
        zIndex: theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', gap: 1, px: { xs: 1, md: 2 } }}>
        {/* Left: Hamburger + Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}>
          <IconButton
            id="sidebar-toggle-btn"
            onClick={onMenuToggle}
            size="large"
            sx={{ color: 'text.primary' }}
          >
            <MenuIcon />
          </IconButton>
          <Box
            id="yt-logo"
            onClick={() => navigate('/')}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
              cursor: 'pointer',
              '&:hover': { opacity: 0.85 },
            }}
          >
            <YouTubeIcon sx={{ color: '#FF0000', fontSize: 34 }} />
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                letterSpacing: '-0.5px',
                color: 'text.primary',
                display: { xs: 'none', sm: 'block' },
              }}
            >
              YouTube
            </Typography>
          </Box>
        </Box>

        {/* Center: Search bar */}
        <Box
          component="form"
          onSubmit={handleSearch}
          sx={{
            display: 'flex',
            alignItems: 'center',
            flex: 1,
            maxWidth: 600,
            mx: { xs: 1, md: 4 },
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              flex: 1,
              border: `1px solid ${focused ? theme.palette.primary.main : theme.palette.divider}`,
              borderRadius: '24px 0 0 24px',
              px: 2,
              py: 0.75,
              bgcolor: focused
                ? alpha(theme.palette.primary.main, 0.05)
                : theme.palette.background.paper,
              transition: 'all 0.2s ease',
            }}
          >
            <InputBase
              id="search-input"
              placeholder="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              fullWidth
              sx={{ color: 'text.primary', fontSize: '1rem' }}
            />
            {query && (
              <IconButton size="small" onClick={() => setQuery('')} sx={{ color: 'text.secondary', p: 0.5 }}>
                <CloseIcon fontSize="small" />
              </IconButton>
            )}
          </Box>
          <IconButton
            id="search-btn"
            type="submit"
            sx={{
              bgcolor: theme.palette.mode === 'dark' ? '#303030' : '#f8f8f8',
              border: `1px solid ${theme.palette.divider}`,
              borderLeft: 'none',
              borderRadius: '0 24px 24px 0',
              px: 2,
              py: 1,
              color: 'text.primary',
              '&:hover': { bgcolor: theme.palette.mode === 'dark' ? '#3d3d3d' : '#e8e8e8' },
            }}
          >
            <SearchIcon />
          </IconButton>
          <Tooltip title="Search with voice">
            <IconButton
              id="voice-search-btn"
              sx={{
                ml: 1,
                bgcolor: theme.palette.mode === 'dark' ? '#303030' : '#f8f8f8',
                '&:hover': { bgcolor: theme.palette.mode === 'dark' ? '#3d3d3d' : '#e8e8e8' },
              }}
            >
              <MicIcon />
            </IconButton>
          </Tooltip>
        </Box>

        {/* Right: Icons */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexShrink: 0 }}>
          <Tooltip title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
            <IconButton
              id="theme-toggle-btn"
              onClick={onThemeToggle}
              sx={{ color: 'text.primary', display: { xs: 'none', sm: 'flex' } }}
            >
              {isDark ? (
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0 .39-.39.39-1.03 0-1.41l-1.06-1.06zm1.06-12.37l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0zM7.05 18.36l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0z" />
                </svg>
              ) : (
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-2.98 0-5.4-2.42-5.4-5.4 0-1.81.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z" />
                </svg>
              )}
            </IconButton>
          </Tooltip>
          <Tooltip title="Create">
            <IconButton id="create-btn" sx={{ color: 'text.primary', display: { xs: 'none', md: 'flex' } }}>
              <VideoCallIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Notifications">
            <IconButton id="notifications-btn" sx={{ color: 'text.primary' }}>
              <Badge badgeContent={7} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
          </Tooltip>
          <Tooltip title="Account">
            <Avatar
              id="user-avatar"
              sx={{
                width: 34,
                height: 34,
                cursor: 'pointer',
                bgcolor: 'primary.main',
                fontSize: '0.9rem',
                fontWeight: 700,
                ml: 0.5,
              }}
            >
              A
            </Avatar>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
