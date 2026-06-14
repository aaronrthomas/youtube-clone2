import React, { useState } from 'react';
import {
  Box, Typography, IconButton, Tooltip, Button,
  List, ListItem, ListItemAvatar, ListItemText, Avatar,
  Divider, Chip,
} from '@mui/material';
import {
  History as HistoryIcon,
  DeleteOutline as DeleteIcon,
  Search as SearchIcon,
  Pause as PauseIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { videos } from '../data/mockData';

// Fake watch-history groups
const historyGroups = [
  {
    label: 'Today',
    items: videos.slice(0, 5).map((v, i) => ({
      ...v,
      watchedAt: `${i + 1}h ago`,
      progress: Math.floor(Math.random() * 80) + 10,
    })),
  },
  {
    label: 'Yesterday',
    items: videos.slice(5, 10).map((v, i) => ({
      ...v,
      watchedAt: `${i + 14}h ago`,
      progress: Math.floor(Math.random() * 80) + 10,
    })),
  },
  {
    label: 'This week',
    items: videos.slice(10, 15).map((v, i) => ({
      ...v,
      watchedAt: `${i + 2} days ago`,
      progress: Math.floor(Math.random() * 80) + 10,
    })),
  },
];

function HistoryItem({ video, onRemove }) {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);

  return (
    <ListItem
      alignItems="flex-start"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      sx={{
        px: 0, py: 1.5, cursor: 'pointer', borderRadius: 2,
        transition: 'background 0.15s',
        '&:hover': { bgcolor: (t) => t.palette.mode === 'dark' ? '#ffffff0a' : '#0000000a' },
      }}
      secondaryAction={
        hovered && (
          <Tooltip title="Remove from history">
            <IconButton size="small" onClick={(e) => { e.stopPropagation(); onRemove(video.id); }}>
              <DeleteIcon fontSize="small" sx={{ color: 'text.secondary' }} />
            </IconButton>
          </Tooltip>
        )
      }
      onClick={() => navigate(`/video/${video.id}`)}
    >
      <ListItemAvatar sx={{ mr: 1.5 }}>
        <Box sx={{ position: 'relative', width: 168, height: 94, borderRadius: 1.5, overflow: 'hidden', flexShrink: 0 }}>
          <Box
            component="img"
            src={video.thumbnail}
            alt={video.title}
            sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          {/* Progress bar */}
          <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 3, bgcolor: 'rgba(255,255,255,0.2)' }}>
            <Box sx={{ height: '100%', width: `${video.progress}%`, bgcolor: '#FF0000' }} />
          </Box>
          {/* Duration */}
          <Box sx={{
            position: 'absolute', bottom: 5, right: 5, bgcolor: 'rgba(0,0,0,0.85)',
            color: '#fff', px: 0.6, py: 0.2, borderRadius: 0.75, fontSize: '0.7rem', fontWeight: 700,
          }}>
            {video.duration}
          </Box>
        </Box>
      </ListItemAvatar>
      <ListItemText
        sx={{ ml: 0 }}
        primary={
          <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.4, mb: 0.5,
            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {video.title}
          </Typography>
        }
        secondary={
          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
              {video.channel}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {video.views} views · Watched {video.watchedAt}
            </Typography>
          </Box>
        }
      />
    </ListItem>
  );
}

export default function HistoryPage() {
  const [groups, setGroups] = useState(historyGroups);
  const [paused, setPaused] = useState(false);

  const removeItem = (id) => {
    setGroups((prev) =>
      prev
        .map((g) => ({ ...g, items: g.items.filter((v) => v.id !== id) }))
        .filter((g) => g.items.length > 0)
    );
  };

  const clearAll = () => setGroups([]);

  return (
    <Box sx={{ maxWidth: 900 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{
            width: 56, height: 56, borderRadius: 2,
            background: 'linear-gradient(135deg, #5C6BC0, #3949AB)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <HistoryIcon sx={{ color: '#fff', fontSize: 28 }} />
          </Box>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>Watch History</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Videos you've recently watched
            </Typography>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            startIcon={<SearchIcon />}
            variant="outlined"
            size="small"
            sx={{ borderRadius: 2, textTransform: 'none' }}
          >
            Search history
          </Button>
          <Button
            startIcon={<PauseIcon />}
            variant="outlined"
            size="small"
            onClick={() => setPaused((p) => !p)}
            sx={{ borderRadius: 2, textTransform: 'none' }}
          >
            {paused ? 'Resume' : 'Pause'} history
          </Button>
          <Button
            startIcon={<DeleteIcon />}
            variant="outlined"
            color="error"
            size="small"
            onClick={clearAll}
            sx={{ borderRadius: 2, textTransform: 'none' }}
          >
            Clear all
          </Button>
        </Box>
      </Box>

      {paused && (
        <Box sx={{
          mb: 3, p: 2, borderRadius: 2, bgcolor: (t) => t.palette.mode === 'dark' ? '#1a1a1a' : '#f5f5f5',
          border: '1px solid', borderColor: 'divider',
        }}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            ⏸ Watch history is paused. Videos you watch won't appear here.
          </Typography>
        </Box>
      )}

      {groups.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 12 }}>
          <HistoryIcon sx={{ fontSize: 72, color: 'text.secondary', mb: 2, opacity: 0.4 }} />
          <Typography variant="h5" sx={{ color: 'text.secondary', mb: 1 }}>No watch history</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>Videos you watch will appear here</Typography>
        </Box>
      ) : (
        groups.map((group) => (
          <Box key={group.label} sx={{ mb: 3 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1, color: 'text.secondary' }}>
              {group.label}
            </Typography>
            <List disablePadding>
              {group.items.map((v, i) => (
                <React.Fragment key={v.id}>
                  <HistoryItem video={v} onRemove={removeItem} />
                  {i < group.items.length - 1 && <Divider sx={{ borderColor: 'divider' }} />}
                </React.Fragment>
              ))}
            </List>
            <Divider sx={{ mt: 2 }} />
          </Box>
        ))
      )}
    </Box>
  );
}
