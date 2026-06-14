import React, { useState } from 'react';
import {
  Box, Typography, Chip, Button, Divider,
  List, ListItem, ListItemIcon, ListItemText, IconButton,
  Collapse,
} from '@mui/material';
import {
  Flag as FlagIcon,
  CheckCircle as CheckIcon,
  Schedule as PendingIcon,
  Cancel as RejectedIcon,
  ExpandMore as ExpandIcon,
  ExpandLess as CollapseIcon,
  DeleteOutline as DeleteIcon,
} from '@mui/icons-material';

const STATUS_META = {
  Resolved: { color: 'success', icon: <CheckIcon fontSize="small" /> },
  Pending: { color: 'warning', icon: <PendingIcon fontSize="small" /> },
  Rejected: { color: 'error', icon: <RejectedIcon fontSize="small" /> },
};

const INITIAL_REPORTS = [
  {
    id: 'r1',
    title: 'Building a Full-Stack App in 60 Minutes — React + Node + MongoDB',
    reason: 'Misleading content',
    detail: 'The title claims 60 minutes but the actual runtime is under 58m. Minor but misleading.',
    date: 'Jun 10, 2026',
    status: 'Resolved',
    channel: 'CodeWithSarah',
  },
  {
    id: 'r2',
    title: 'Lo-Fi Chill Beats to Study / Relax 🎵 [2 Hour Mix]',
    reason: 'Copyright',
    detail: 'Background track appears to include unlicensed music from another artist.',
    date: 'Jun 5, 2026',
    status: 'Pending',
    channel: 'MelodyMakers',
  },
  {
    id: 'r3',
    title: 'Gordon Ramsay Reacts to My Beef Wellington Recipe 👨‍🍳',
    reason: 'Misleading thumbnail',
    detail: 'The thumbnail implies Gordon Ramsay personally appears in the video, which he does not.',
    date: 'May 28, 2026',
    status: 'Rejected',
    channel: 'ChefMarcus',
  },
  {
    id: 'r4',
    title: 'The Most Insane Gaming Setup of 2024 — $150,000 PC Tour',
    reason: 'Spam / Misleading',
    detail: 'Price claims seem exaggerated and not verifiable.',
    date: 'May 14, 2026',
    status: 'Resolved',
    channel: 'GameSphere',
  },
];

function ReportCard({ report, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const meta = STATUS_META[report.status];

  return (
    <Box
      sx={{
        border: '1px solid', borderColor: 'divider', borderRadius: 2,
        overflow: 'hidden', mb: 2,
        bgcolor: (t) => t.palette.mode === 'dark' ? '#141414' : '#fafafa',
      }}
    >
      <Box sx={{ px: 3, py: 2, display: 'flex', alignItems: 'flex-start', gap: 2 }}>
        <Box sx={{ flex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5, flexWrap: 'wrap' }}>
            <Chip
              icon={meta.icon}
              label={report.status}
              color={meta.color}
              size="small"
              variant="outlined"
              sx={{ fontWeight: 700 }}
            />
            <Chip label={report.reason} size="small" variant="outlined" sx={{ fontSize: '0.75rem' }} />
          </Box>
          <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
            {report.title}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {report.channel} · Reported on {report.date}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <IconButton size="small" onClick={() => setExpanded((e) => !e)}>
            {expanded ? <CollapseIcon fontSize="small" /> : <ExpandIcon fontSize="small" />}
          </IconButton>
          <IconButton size="small" onClick={() => onDelete(report.id)} sx={{ color: 'text.secondary', '&:hover': { color: 'error.main' } }}>
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>
      <Collapse in={expanded}>
        <Divider />
        <Box sx={{ px: 3, py: 2, bgcolor: (t) => t.palette.mode === 'dark' ? '#1a1a1a' : '#f5f5f5' }}>
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, display: 'block', mb: 0.5 }}>
            Your report detail:
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {report.detail}
          </Typography>
          {report.status === 'Resolved' && (
            <Box sx={{ mt: 2, p: 1.5, borderRadius: 1.5, bgcolor: 'success.main', opacity: 0.85 }}>
              <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                ✅ Thank you for your report. We reviewed the content and took appropriate action.
              </Typography>
            </Box>
          )}
          {report.status === 'Rejected' && (
            <Box sx={{ mt: 2, p: 1.5, borderRadius: 1.5, bgcolor: 'error.main', opacity: 0.85 }}>
              <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                ❌ We reviewed your report and found the content does not violate our Community Guidelines.
              </Typography>
            </Box>
          )}
        </Box>
      </Collapse>
    </Box>
  );
}

export default function ReportHistoryPage() {
  const [reports, setReports] = useState(INITIAL_REPORTS);

  const deleteReport = (id) => setReports((prev) => prev.filter((r) => r.id !== id));

  const counts = {
    total: reports.length,
    resolved: reports.filter((r) => r.status === 'Resolved').length,
    pending: reports.filter((r) => r.status === 'Pending').length,
    rejected: reports.filter((r) => r.status === 'Rejected').length,
  };

  return (
    <Box sx={{ maxWidth: 720 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
        <Box sx={{
          width: 56, height: 56, borderRadius: 2,
          background: 'linear-gradient(135deg, #E53935, #B71C1C)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <FlagIcon sx={{ color: '#fff', fontSize: 28 }} />
        </Box>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>Report History</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Content you've flagged for review
          </Typography>
        </Box>
      </Box>

      {/* Stats row */}
      <Box sx={{
        display: 'flex', gap: 2, mb: 4, flexWrap: 'wrap',
      }}>
        {[
          { label: 'Total Reports', count: counts.total, color: '#607D8B' },
          { label: 'Resolved', count: counts.resolved, color: '#4CAF50' },
          { label: 'Pending', count: counts.pending, color: '#FF9800' },
          { label: 'Rejected', count: counts.rejected, color: '#F44336' },
        ].map((s) => (
          <Box
            key={s.label}
            sx={{
              flex: '1 1 120px', p: 2, borderRadius: 2, textAlign: 'center',
              bgcolor: (t) => t.palette.mode === 'dark' ? '#1a1a1a' : '#f5f5f5',
              border: '1px solid', borderColor: 'divider',
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 800, color: s.color }}>{s.count}</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>{s.label}</Typography>
          </Box>
        ))}
      </Box>

      <Divider sx={{ mb: 3 }} />

      {reports.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 12 }}>
          <FlagIcon sx={{ fontSize: 72, color: 'text.secondary', mb: 2, opacity: 0.4 }} />
          <Typography variant="h5" sx={{ color: 'text.secondary', mb: 1 }}>No reports yet</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            When you report content, it will appear here
          </Typography>
        </Box>
      ) : (
        reports.map((r) => (
          <ReportCard key={r.id} report={r} onDelete={deleteReport} />
        ))
      )}
    </Box>
  );
}
