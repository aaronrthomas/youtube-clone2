import React, { useState } from 'react';
import {
  Box, Typography, Switch, Divider, List, ListItem,
  ListItemText, ListItemSecondaryAction, Select, MenuItem,
  FormControl, Avatar, Button, Chip, Slider, useTheme,
} from '@mui/material';
import {
  Settings as SettingsIcon,
  DarkMode as DarkModeIcon,
  Notifications as NotifIcon,
  Language as LanguageIcon,
  ClosedCaption as CaptionIcon,
  HighQuality as QualityIcon,
  Security as PrivacyIcon,
  HelpOutline as HelpIcon,
  DeleteForever as DeleteIcon,
} from '@mui/icons-material';

function SettingSection({ title, icon, children }) {
  return (
    <Box sx={{ mb: 5 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
        <Box sx={{ color: 'primary.main' }}>{icon}</Box>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>{title}</Typography>
      </Box>
      <Box
        sx={{
          borderRadius: 2, border: '1px solid', borderColor: 'divider',
          bgcolor: (t) => t.palette.mode === 'dark' ? '#141414' : '#fafafa',
          overflow: 'hidden',
        }}
      >
        {children}
      </Box>
    </Box>
  );
}

function SettingRow({ primary, secondary, action, divider = true }) {
  return (
    <>
      <Box sx={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        px: 3, py: 2, gap: 2,
      }}>
        <Box>
          <Typography variant="body1" sx={{ fontWeight: 500 }}>{primary}</Typography>
          {secondary && (
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>{secondary}</Typography>
          )}
        </Box>
        <Box sx={{ flexShrink: 0 }}>{action}</Box>
      </Box>
      {divider && <Divider sx={{ borderColor: 'divider' }} />}
    </>
  );
}

export default function SettingsPage() {
  const theme = useTheme();
  const [settings, setSettings] = useState({
    autoplay: true,
    notifications: true,
    restrictedMode: false,
    captions: false,
    quality: 'Auto',
    language: 'English',
    location: 'India',
    playbackSpeed: 1,
  });

  const toggle = (key) => setSettings((s) => ({ ...s, [key]: !s[key] }));
  const set = (key, val) => setSettings((s) => ({ ...s, [key]: val }));

  return (
    <Box sx={{ maxWidth: 720 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 5 }}>
        <Box sx={{
          width: 56, height: 56, borderRadius: 2,
          background: 'linear-gradient(135deg, #607D8B, #455A64)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <SettingsIcon sx={{ color: '#fff', fontSize: 28 }} />
        </Box>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>Settings</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Manage your YouTube experience
          </Typography>
        </Box>
      </Box>

      {/* Account */}
      <SettingSection title="Account" icon={<Avatar sx={{ width: 24, height: 24, bgcolor: 'primary.main', fontSize: '0.8rem' }}>A</Avatar>}>
        <SettingRow
          primary="Signed in as"
          secondary="aaron@example.com"
          action={<Chip label="Google Account" size="small" variant="outlined" />}
        />
        <SettingRow
          primary="Your data in YouTube"
          secondary="Manage your YouTube activity and data"
          action={<Button size="small" sx={{ textTransform: 'none' }}>Manage</Button>}
          divider={false}
        />
      </SettingSection>

      {/* Playback */}
      <SettingSection title="Playback & Performance" icon={<QualityIcon />}>
        <SettingRow
          primary="Autoplay next video"
          secondary="When you finish a video, automatically play the next one"
          action={<Switch checked={settings.autoplay} onChange={() => toggle('autoplay')} color="primary" />}
        />
        <SettingRow
          primary="Default video quality"
          secondary="Choose the default quality for videos"
          action={
            <FormControl size="small">
              <Select
                value={settings.quality}
                onChange={(e) => set('quality', e.target.value)}
                sx={{ minWidth: 100, fontSize: '0.85rem' }}
              >
                {['Auto', '4K', '1080p', '720p', '480p', '360p'].map((q) => (
                  <MenuItem key={q} value={q}>{q}</MenuItem>
                ))}
              </Select>
            </FormControl>
          }
        />
        <Box sx={{ px: 3, py: 2 }}>
          <Typography variant="body1" sx={{ fontWeight: 500, mb: 0.5 }}>
            Default playback speed
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 2 }}>
            Current: {settings.playbackSpeed}×
          </Typography>
          <Slider
            value={settings.playbackSpeed}
            min={0.25} max={2} step={0.25}
            marks={[
              { value: 0.25, label: '0.25×' },
              { value: 0.5, label: '0.5×' },
              { value: 1, label: '1×' },
              { value: 1.5, label: '1.5×' },
              { value: 2, label: '2×' },
            ]}
            onChange={(_, v) => set('playbackSpeed', v)}
            valueLabelDisplay="auto"
            valueLabelFormat={(v) => `${v}×`}
            sx={{ color: 'primary.main' }}
          />
        </Box>
      </SettingSection>

      {/* Notifications */}
      <SettingSection title="Notifications" icon={<NotifIcon />}>
        <SettingRow
          primary="Push notifications"
          secondary="Receive notifications from subscribed channels"
          action={<Switch checked={settings.notifications} onChange={() => toggle('notifications')} color="primary" />}
        />
        <SettingRow
          primary="Email notifications"
          secondary="Get weekly digest of recommended videos"
          action={<Switch defaultChecked color="primary" />}
          divider={false}
        />
      </SettingSection>

      {/* Captions */}
      <SettingSection title="Subtitles & Captions" icon={<CaptionIcon />}>
        <SettingRow
          primary="Auto-generate captions"
          secondary="Show automatically generated captions when available"
          action={<Switch checked={settings.captions} onChange={() => toggle('captions')} color="primary" />}
          divider={false}
        />
      </SettingSection>

      {/* Language & Region */}
      <SettingSection title="Language & Region" icon={<LanguageIcon />}>
        <SettingRow
          primary="Language"
          action={
            <FormControl size="small">
              <Select value={settings.language} onChange={(e) => set('language', e.target.value)} sx={{ minWidth: 130, fontSize: '0.85rem' }}>
                {['English', 'Hindi', 'Spanish', 'French', 'German', 'Japanese'].map((l) => (
                  <MenuItem key={l} value={l}>{l}</MenuItem>
                ))}
              </Select>
            </FormControl>
          }
        />
        <SettingRow
          primary="Location"
          secondary="Content recommendations are based on this"
          action={
            <FormControl size="small">
              <Select value={settings.location} onChange={(e) => set('location', e.target.value)} sx={{ minWidth: 130, fontSize: '0.85rem' }}>
                {['India', 'United States', 'United Kingdom', 'Canada', 'Australia'].map((l) => (
                  <MenuItem key={l} value={l}>{l}</MenuItem>
                ))}
              </Select>
            </FormControl>
          }
          divider={false}
        />
      </SettingSection>

      {/* Privacy */}
      <SettingSection title="Privacy & Safety" icon={<PrivacyIcon />}>
        <SettingRow
          primary="Restricted mode"
          secondary="Helps filter potentially mature content"
          action={<Switch checked={settings.restrictedMode} onChange={() => toggle('restrictedMode')} color="primary" />}
        />
        <SettingRow
          primary="Keep all my subscriptions private"
          action={<Switch defaultChecked={false} color="primary" />}
          divider={false}
        />
      </SettingSection>

      {/* Danger zone */}
      <SettingSection title="Advanced" icon={<DeleteIcon sx={{ color: 'error.main' }} />}>
        <SettingRow
          primary="Clear search history"
          secondary="Remove all your past search queries"
          action={<Button size="small" color="error" variant="outlined" sx={{ textTransform: 'none', borderRadius: 2 }}>Clear</Button>}
        />
        <SettingRow
          primary="Clear watch history"
          secondary="Remove all videos from your watch history"
          action={<Button size="small" color="error" variant="outlined" sx={{ textTransform: 'none', borderRadius: 2 }}>Clear</Button>}
          divider={false}
        />
      </SettingSection>
    </Box>
  );
}
