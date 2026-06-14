import React from 'react';
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Divider,
  Avatar,
  useTheme,
  Tooltip,
} from '@mui/material';
import {
  Home as HomeIcon,
  Explore as ExploreIcon,
  Subscriptions as SubscriptionsIcon,
  VideoLibrary as VideoLibraryIcon,
  History as HistoryIcon,
  OndemandVideo as WatchLaterIcon,
  ThumbUp as LikedIcon,
  Settings as SettingsIcon,
  Flag as FlagIcon,
  Help as HelpIcon,
  YouTube as YouTubeIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { channels } from '../data/mockData';

const DRAWER_WIDTH = 240;
const MINI_DRAWER_WIDTH = 72;

const mainNavItems = [
  { label: 'Home', icon: <HomeIcon />, path: '/' },
  { label: 'Explore', icon: <ExploreIcon />, path: '/search?q=trending' },
  { label: 'Subscriptions', icon: <SubscriptionsIcon />, path: '/search?q=subscriptions' },
];

const libraryItems = [
  { label: 'Library', icon: <VideoLibraryIcon />, path: '/library' },
  { label: 'History', icon: <HistoryIcon />, path: '/history' },
  { label: 'Watch Later', icon: <WatchLaterIcon />, path: '/watch-later' },
  { label: 'Liked Videos', icon: <LikedIcon />, path: '/liked-videos' },
];

const footerItems = [
  { label: 'Settings', icon: <SettingsIcon />, path: '/settings' },
  { label: 'Report History', icon: <FlagIcon />, path: '/report-history' },
  { label: 'Help', icon: <HelpIcon />, path: '/help' },
];

function NavItem({ icon, label, active, mini, onClick }) {
  const theme = useTheme();

  if (mini) {
    return (
      <Tooltip title={label} placement="right" arrow>
        <ListItemButton
          onClick={onClick}
          sx={{
            flexDirection: 'column',
            py: 1.5,
            px: 1,
            borderRadius: 2,
            mx: 0.5,
            my: 0.25,
            minHeight: 'auto',
            gap: 0.5,
            bgcolor: active ? (theme.palette.mode === 'dark' ? '#ffffff18' : '#00000010') : 'transparent',
            '&:hover': { bgcolor: theme.palette.mode === 'dark' ? '#ffffff18' : '#00000010' },
          }}
        >
          <ListItemIcon sx={{ minWidth: 'auto', color: active ? 'text.primary' : 'text.secondary' }}>
            {icon}
          </ListItemIcon>
          <Typography variant="caption" sx={{ fontSize: '0.6rem', color: active ? 'text.primary' : 'text.secondary' }}>
            {label}
          </Typography>
        </ListItemButton>
      </Tooltip>
    );
  }

  return (
    <ListItemButton
      onClick={onClick}
      sx={{
        borderRadius: 2,
        mx: 1,
        my: 0.25,
        bgcolor: active ? (theme.palette.mode === 'dark' ? '#ffffff18' : '#00000010') : 'transparent',
        '&:hover': { bgcolor: theme.palette.mode === 'dark' ? '#ffffff18' : '#00000010' },
      }}
    >
      <ListItemIcon sx={{ minWidth: 40, color: active ? 'text.primary' : 'text.secondary' }}>
        {icon}
      </ListItemIcon>
      <ListItemText
        primary={label}
        primaryTypographyProps={{
          fontSize: '0.875rem',
          fontWeight: active ? 600 : 400,
          color: active ? 'text.primary' : 'text.secondary',
        }}
      />
    </ListItemButton>
  );
}

export default function Sidebar({ open, variant }) {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const mini = variant === 'mini';

  const drawerContent = (
    <Box
      sx={{
        overflowY: 'auto',
        overflowX: 'hidden',
        height: '100%',
        pt: 1,
        '&::-webkit-scrollbar': { width: 4 },
        '&::-webkit-scrollbar-thumb': { bgcolor: '#555', borderRadius: 2 },
      }}
    >
      <List disablePadding>
        {mainNavItems.map((item) => (
          <NavItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            active={location.pathname === item.path || (item.path.startsWith('/search') && location.pathname === '/search')}
            mini={mini}
            onClick={() => navigate(item.path)}
          />
        ))}
      </List>

      {!mini && (
        <>
          <Divider sx={{ my: 1, borderColor: 'divider' }} />
          <List disablePadding>
            {libraryItems.map((item) => (
              <NavItem
                key={item.label}
                icon={item.icon}
                label={item.label}
                mini={false}
                active={location.pathname === item.path}
                onClick={() => navigate(item.path)}
              />
            ))}
          </List>

          <Divider sx={{ my: 1, borderColor: 'divider' }} />
          <Box sx={{ px: 2, py: 1 }}>
            <Typography variant="subtitle2" sx={{ color: 'text.primary', fontWeight: 700, mb: 1 }}>
              Subscriptions
            </Typography>
          </Box>
          <List disablePadding>
            {channels.slice(0, 6).map((ch) => (
              <ListItemButton
                key={ch.id}
                id={`sub-${ch.id}`}
                onClick={() => navigate(`/channel/${ch.id}`)}
                sx={{
                  borderRadius: 2,
                  mx: 1,
                  my: 0.25,
                  '&:hover': { bgcolor: theme.palette.mode === 'dark' ? '#ffffff18' : '#00000010' },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <Avatar src={ch.avatar} sx={{ width: 26, height: 26 }} />
                </ListItemIcon>
                <ListItemText
                  primary={ch.name}
                  primaryTypographyProps={{ fontSize: '0.875rem', color: 'text.secondary' }}
                />
              </ListItemButton>
            ))}
          </List>

          <Divider sx={{ my: 1, borderColor: 'divider' }} />
          <List disablePadding>
            {footerItems.map((item) => (
              <NavItem
                key={item.label}
                icon={item.icon}
                label={item.label}
                mini={false}
                active={location.pathname === item.path}
                onClick={() => navigate(item.path)}
              />
            ))}
          </List>

          <Divider sx={{ my: 1, borderColor: 'divider' }} />
          <Box sx={{ px: 2, py: 2 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary', lineHeight: 1.8, display: 'block' }}>
              About Press Copyright
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', lineHeight: 1.8, display: 'block' }}>
              Contact us Creators Advertise
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', lineHeight: 1.8, display: 'block' }}>
              Developers
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', lineHeight: 1.8, display: 'block', mt: 1 }}>
              Privacy Policy · Terms of Service · Cookie Policy
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1.5 }}>
              <YouTubeIcon sx={{ color: '#FF0000', fontSize: 18 }} />
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                © 2024 YouTube Clone
              </Typography>
            </Box>
          </Box>
        </>
      )}
    </Box>
  );

  return (
    <Drawer
      variant="permanent"
      open={open}
      sx={{
        width: mini ? MINI_DRAWER_WIDTH : DRAWER_WIDTH,
        flexShrink: 0,
        display: { xs: 'none', md: 'flex' },
        '& .MuiDrawer-paper': {
          width: mini ? MINI_DRAWER_WIDTH : DRAWER_WIDTH,
          boxSizing: 'border-box',
          top: '64px',
          height: 'calc(100% - 64px)',
          bgcolor: 'background.default',
          border: 'none',
          transition: theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
          overflowX: 'hidden',
        },
      }}
    >
      {drawerContent}
    </Drawer>
  );
}
