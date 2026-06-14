import React, { useState } from 'react';
import {
  Box, Typography, IconButton, Button, Tooltip,
  List, ListItem, ListItemAvatar, ListItemText, Avatar,
  Divider, Chip,
} from '@mui/material';
import {
  WatchLater as WatchLaterIcon,
  DeleteOutline as DeleteIcon,
  PlayArrow as PlayIcon,
  DragIndicator as DragIcon,
  Shuffle as ShuffleIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { videos } from '../data/mockData';

const initialList = videos.slice(2, 11).map((v) => ({ ...v }));

export default function WatchLaterPage() {
  const navigate = useNavigate();
  const [list, setList] = useState(initialList);

  const remove = (id) => setList((prev) => prev.filter((v) => v.id !== id));
  const clearAll = () => setList([]);
  const totalDuration = `${list.length * 18} min`;

  return (
    <Box sx={{ maxWidth: 900 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', gap: 3, mb: 5, flexWrap: { xs: 'wrap', md: 'nowrap' } }}>
        {/* Playlist card */}
        <Box
          sx={{
            flexShrink: 0, width: { xs: '100%', md: 280 }, borderRadius: 3, overflow: 'hidden',
            background: 'linear-gradient(160deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)',
            position: 'relative', minHeight: 200,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            p: 3, gap: 1.5,
          }}
        >
          <WatchLaterIcon sx={{ fontSize: 56, color: '#fff', opacity: 0.9 }} />
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, textAlign: 'center' }}>
            Watch Later
          </Typography>
          <Chip
            label={`${list.length} videos`}
            size="small"
            sx={{ bgcolor: 'rgba(255,255,255,0.15)', color: '#fff', fontWeight: 600 }}
          />
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
            ~{totalDuration} remaining
          </Typography>
        </Box>

        {/* Actions + info */}
        <Box sx={{ flex: 1 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>Watch Later</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
            {list.length} videos saved · ~{totalDuration}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              startIcon={<PlayIcon />}
              onClick={() => list.length && navigate(`/video/${list[0].id}`)}
              sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 700, bgcolor: '#FF0000', '&:hover': { bgcolor: '#CC0000' } }}
            >
              Play all
            </Button>
            <Button
              variant="outlined"
              startIcon={<ShuffleIcon />}
              sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
            >
              Shuffle
            </Button>
            <Button
              variant="outlined"
              color="error"
              startIcon={<DeleteIcon />}
              onClick={clearAll}
              sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
            >
              Clear all
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Video list */}
      {list.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 12 }}>
          <WatchLaterIcon sx={{ fontSize: 72, color: 'text.secondary', mb: 2, opacity: 0.4 }} />
          <Typography variant="h5" sx={{ color: 'text.secondary', mb: 1 }}>Queue is empty</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Save videos to watch them later
          </Typography>
          <Button
            variant="contained"
            onClick={() => navigate('/')}
            sx={{ mt: 3, borderRadius: 2, textTransform: 'none', fontWeight: 700, bgcolor: '#FF0000', '&:hover': { bgcolor: '#CC0000' } }}
          >
            Browse videos
          </Button>
        </Box>
      ) : (
        <List disablePadding>
          {list.map((v, i) => (
            <React.Fragment key={v.id}>
              <ListItem
                alignItems="flex-start"
                sx={{
                  px: 0, py: 1.5, cursor: 'pointer', borderRadius: 2,
                  '&:hover': { bgcolor: (t) => t.palette.mode === 'dark' ? '#ffffff0a' : '#0000000a' },
                }}
                onClick={() => navigate(`/video/${v.id}`)}
              >
                {/* Index + drag handle */}
                <Box sx={{ display: 'flex', alignItems: 'center', mr: 1, color: 'text.secondary', flexShrink: 0 }}>
                  <DragIcon sx={{ fontSize: 18, opacity: 0.5, mr: 0.5 }} />
                  <Typography variant="body2" sx={{ width: 20, textAlign: 'center', fontWeight: 600 }}>
                    {i + 1}
                  </Typography>
                </Box>

                <ListItemAvatar sx={{ mr: 1.5 }}>
                  <Box sx={{ position: 'relative', width: 168, height: 94, borderRadius: 1.5, overflow: 'hidden', flexShrink: 0 }}>
                    <Box
                      component="img" src={v.thumbnail} alt={v.title}
                      sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <Box sx={{
                      position: 'absolute', bottom: 5, right: 5, bgcolor: 'rgba(0,0,0,0.85)',
                      color: '#fff', px: 0.6, py: 0.2, borderRadius: 0.75, fontSize: '0.7rem', fontWeight: 700,
                    }}>
                      {v.duration}
                    </Box>
                  </Box>
                </ListItemAvatar>

                <ListItemText
                  primary={
                    <Typography variant="body2" sx={{
                      fontWeight: 600, lineHeight: 1.4, mb: 0.5,
                      display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
                    }}>
                      {v.title}
                    </Typography>
                  }
                  secondary={
                    <Box>
                      <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                        {v.channel}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {v.views} views · {v.uploadTime}
                      </Typography>
                    </Box>
                  }
                />

                <Tooltip title="Remove">
                  <IconButton
                    size="small"
                    onClick={(e) => { e.stopPropagation(); remove(v.id); }}
                    sx={{ ml: 1, color: 'text.secondary', '&:hover': { color: 'error.main' } }}
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </ListItem>
              {i < list.length - 1 && <Divider sx={{ borderColor: 'divider' }} />}
            </React.Fragment>
          ))}
        </List>
      )}
    </Box>
  );
}
