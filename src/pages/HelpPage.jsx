import React, { useState } from 'react';
import {
  Box, Typography, Accordion, AccordionSummary, AccordionDetails,
  InputBase, Grid, Card, CardContent, Button, Chip, Divider,
} from '@mui/material';
import {
  Help as HelpIcon,
  ExpandMore as ExpandMoreIcon,
  Search as SearchIcon,
  PlayCircleOutline as VideoIcon,
  AccountCircle as AccountIcon,
  Security as PrivacyIcon,
  MonetizationOn as MoneyIcon,
  BugReport as BugIcon,
  ContactSupport as ContactIcon,
} from '@mui/icons-material';

const TOPICS = [
  { icon: <VideoIcon />, label: 'Videos & Playback', color: '#FF0000' },
  { icon: <AccountIcon />, label: 'Account & Settings', color: '#1976D2' },
  { icon: <PrivacyIcon />, label: 'Privacy & Safety', color: '#388E3C' },
  { icon: <MoneyIcon />, label: 'Monetization', color: '#F57C00' },
  { icon: <BugIcon />, label: 'Troubleshooting', color: '#7B1FA2' },
  { icon: <ContactIcon />, label: 'Contact Us', color: '#00796B' },
];

const FAQS = [
  {
    q: 'How do I upload a video?',
    a: 'Click the "Create" button (camera icon) in the top bar, then select "Upload video". You can drag and drop your video file or browse for it. Fill in the title, description, and thumbnail, then choose your visibility settings before publishing.',
  },
  {
    q: 'Why is my video not showing in search results?',
    a: 'New videos may take up to 24 hours to appear in search results. Make sure your video is set to "Public" and not "Private" or "Unlisted". Adding a descriptive title, detailed description, and relevant tags helps YouTube\'s algorithm index your content.',
  },
  {
    q: 'How do I enable dark mode?',
    a: 'Click the sun/moon icon in the top navigation bar to toggle between dark and light mode. Your preference is saved automatically.',
  },
  {
    q: 'How do I manage my notification settings?',
    a: 'Go to Settings → Notifications. You can enable or disable push notifications, email digests, and per-channel notification preferences from your subscriptions.',
  },
  {
    q: 'What video formats are supported?',
    a: 'YouTube supports MOV, MPEG4, MP4, AVI, WMV, MPEGPS, FLV, 3GPP, WebM, DNxHR, ProRes, CineForm, and HEVC (h265). The maximum file size is 256 GB and the maximum duration is 12 hours.',
  },
  {
    q: 'How do I report inappropriate content?',
    a: 'Click the three-dot (⋮) menu on any video and select "Report". Choose the reason that best describes the violation. You can track the status of your reports in the "Report History" section of the sidebar.',
  },
  {
    q: 'How does the recommendation algorithm work?',
    a: 'YouTube\'s recommendation system considers watch history, search history, location, age, liked videos, and viewing patterns. The more you interact with content (watch fully, like, comment), the better tailored your recommendations become.',
  },
  {
    q: 'Can I download videos for offline viewing?',
    a: 'YouTube Premium subscribers can download videos for offline viewing on mobile devices. Downloaded videos are available in the "Downloads" section of the app and expire after 30 days.',
  },
  {
    q: 'How do I become a YouTube Partner?',
    a: 'To join the YouTube Partner Program (YPP), your channel needs at least 1,000 subscribers and 4,000 valid watch hours in the past 12 months (or 10M Shorts views in 90 days). Apply in YouTube Studio under "Monetization".',
  },
  {
    q: 'What is Restricted Mode?',
    a: 'Restricted Mode is an optional setting that filters out potentially mature content. It uses video metadata, community flagging, and other signals. Enable it in Settings → Privacy & Safety.',
  },
];

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  const filtered = FAQS.filter(
    (f) =>
      f.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto' }}>
      {/* Hero */}
      <Box
        sx={{
          textAlign: 'center', mb: 6, py: 6, px: 3,
          borderRadius: 4,
          background: (t) => t.palette.mode === 'dark'
            ? 'linear-gradient(135deg, #1a0a0a 0%, #2a1a1a 100%)'
            : 'linear-gradient(135deg, #fff5f5 0%, #ffe8e8 100%)',
          border: '1px solid', borderColor: 'divider',
        }}
      >
        <Box sx={{
          width: 72, height: 72, borderRadius: '50%', mx: 'auto', mb: 2,
          background: 'linear-gradient(135deg, #FF0000, #FF6B6B)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <HelpIcon sx={{ color: '#fff', fontSize: 36 }} />
        </Box>
        <Typography variant="h3" sx={{ fontWeight: 800, mb: 1 }}>Help Center</Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
          Find answers to common questions about YouTube
        </Typography>

        {/* Search */}
        <Box sx={{
          display: 'flex', alignItems: 'center',
          bgcolor: (t) => t.palette.mode === 'dark' ? '#1a1a1a' : '#fff',
          border: '1px solid', borderColor: 'primary.main',
          borderRadius: '40px', px: 2.5, py: 1.25, maxWidth: 480, mx: 'auto',
          boxShadow: '0 4px 20px rgba(255,0,0,0.15)',
        }}>
          <SearchIcon sx={{ color: 'text.secondary', mr: 1.5 }} />
          <InputBase
            id="help-search"
            placeholder="Search help articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            fullWidth
            sx={{ fontSize: '0.95rem' }}
          />
        </Box>
      </Box>

      {/* Topic cards */}
      {!searchQuery && (
        <Box sx={{ mb: 6 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Browse by topic</Typography>
          <Grid container spacing={2}>
            {TOPICS.map((topic) => (
              <Grid item xs={6} sm={4} key={topic.label}>
                <Card
                  elevation={0}
                  sx={{
                    border: '1px solid', borderColor: 'divider', cursor: 'pointer',
                    borderRadius: 2, transition: 'all 0.2s',
                    '&:hover': { borderColor: topic.color, transform: 'translateY(-3px)', boxShadow: `0 8px 24px ${topic.color}30` },
                  }}
                >
                  <CardContent sx={{ textAlign: 'center', py: 3 }}>
                    <Box sx={{ color: topic.color, fontSize: 36, mb: 1 }}>{topic.icon}</Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>{topic.label}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      <Divider sx={{ mb: 4 }} />

      {/* FAQs */}
      <Box>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          {searchQuery ? `Results for "${searchQuery}" (${filtered.length})` : 'Frequently Asked Questions'}
        </Typography>

        {filtered.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="body1" sx={{ color: 'text.secondary' }}>
              No results found. Try a different search term.
            </Typography>
          </Box>
        ) : (
          filtered.map((faq, i) => (
            <Accordion
              key={i}
              expanded={expanded === i}
              onChange={(_, open) => setExpanded(open ? i : false)}
              elevation={0}
              sx={{
                mb: 1, border: '1px solid', borderColor: 'divider',
                borderRadius: '12px !important', overflow: 'hidden',
                '&:before': { display: 'none' },
                bgcolor: (t) => t.palette.mode === 'dark' ? '#141414' : '#fafafa',
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                sx={{ px: 3, py: 0.5, '&:hover': { bgcolor: (t) => t.palette.mode === 'dark' ? '#1f1f1f' : '#f0f0f0' } }}
              >
                <Typography variant="body1" sx={{ fontWeight: 600 }}>{faq.q}</Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ px: 3, pb: 3 }}>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
                  {faq.a}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                  <Typography variant="caption" sx={{ color: 'text.secondary', alignSelf: 'center' }}>
                    Was this helpful?
                  </Typography>
                  <Chip label="👍 Yes" size="small" clickable variant="outlined" />
                  <Chip label="👎 No" size="small" clickable variant="outlined" />
                </Box>
              </AccordionDetails>
            </Accordion>
          ))
        )}
      </Box>

      {/* Contact */}
      <Box sx={{
        mt: 6, p: 4, borderRadius: 3, textAlign: 'center',
        bgcolor: (t) => t.palette.mode === 'dark' ? '#141414' : '#f9f9f9',
        border: '1px solid', borderColor: 'divider',
      }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Still need help?</Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
          Our support team is available 24/7 to assist you
        </Typography>
        <Button
          variant="contained"
          startIcon={<ContactIcon />}
          sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 700, bgcolor: '#FF0000', '&:hover': { bgcolor: '#CC0000' } }}
        >
          Contact Support
        </Button>
      </Box>
    </Box>
  );
}
