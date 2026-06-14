import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline, Box, Toolbar } from '@mui/material';
import { darkTheme, lightTheme } from './theme';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import HomePage from './pages/HomePage';
import VideoDetailPage from './pages/VideoDetailPage';
import SearchPage from './pages/SearchPage';
import ChannelPage from './pages/ChannelPage';
import LibraryPage from './pages/LibraryPage';
import HistoryPage from './pages/HistoryPage';
import WatchLaterPage from './pages/WatchLaterPage';
import LikedVideosPage from './pages/LikedVideosPage';
import SettingsPage from './pages/SettingsPage';
import ReportHistoryPage from './pages/ReportHistoryPage';
import HelpPage from './pages/HelpPage';

const DRAWER_WIDTH = 240;
const MINI_DRAWER_WIDTH = 72;

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const theme = isDark ? darkTheme : lightTheme;
  const sidebarVariant = sidebarOpen ? 'full' : 'mini';
  const drawerWidth = sidebarOpen ? DRAWER_WIDTH : MINI_DRAWER_WIDTH;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
          {/* Top navbar */}
          <Navbar
            onMenuToggle={() => setSidebarOpen((o) => !o)}
            isDark={isDark}
            onThemeToggle={() => setIsDark((d) => !d)}
          />

          {/* Sidebar */}
          <Sidebar open={sidebarOpen} variant={sidebarVariant} />

          {/* Main content */}
          <Box
            component="main"
            sx={{
              flexGrow: 1,
              ml: { md: `${drawerWidth}px` },
              transition: theme.transitions.create('margin', {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.enteringScreen,
              }),
              overflow: 'hidden',
            }}
          >
            {/* Offset for fixed Navbar */}
            <Toolbar />

            {/* Page content */}
            <Box sx={{ px: { xs: 2, sm: 3, md: 4 }, py: 3, maxWidth: 1800, mx: 'auto' }}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/video/:id" element={<VideoDetailPage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/channel/:id" element={<ChannelPage />} />
                <Route path="/library" element={<LibraryPage />} />
                <Route path="/history" element={<HistoryPage />} />
                <Route path="/watch-later" element={<WatchLaterPage />} />
                <Route path="/liked-videos" element={<LikedVideosPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/report-history" element={<ReportHistoryPage />} />
                <Route path="/help" element={<HelpPage />} />
                {/* Catch-all */}
                <Route path="*" element={<HomePage />} />
              </Routes>
            </Box>
          </Box>
        </Box>
      </Router>
    </ThemeProvider>
  );
}
