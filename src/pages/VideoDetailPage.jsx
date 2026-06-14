import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Avatar,
  Button,
  IconButton,
  Divider,
  Chip,
  Stack,
  Collapse,
  TextField,
  useTheme,
  Grid,
} from '@mui/material';
import {
  ThumbUp as ThumbUpIcon,
  ThumbDown as ThumbDownIcon,
  Share as ShareIcon,
  MoreHoriz as MoreHorizIcon,
  CheckCircle as VerifiedIcon,
  NotificationsActive as BellIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
} from '@mui/icons-material';
import VideoPlayer from '../components/VideoPlayer';
import VideoCard from '../components/VideoCard';
import { VideoRowSkeleton } from '../components/Loader';
import { getVideoById, getChannelById, getRelatedVideos } from '../data/mockData';

function CommentItem({ comment }) {
  const [liked, setLiked] = useState(false);
  return (
    <Box sx={{ display: 'flex', gap: 1.5, mb: 3 }}>
      <Avatar src={comment.avatar} sx={{ width: 36, height: 36 }} />
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
          <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.primary' }}>
            {comment.author}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {comment.time}
          </Typography>
        </Box>
        <Typography variant="body2" sx={{ color: 'text.primary', mb: 0.75 }}>
          {comment.text}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <IconButton
            size="small"
            onClick={() => setLiked((l) => !l)}
            sx={{ color: liked ? 'primary.main' : 'text.secondary' }}
          >
            <ThumbUpIcon sx={{ fontSize: 16 }} />
          </IconButton>
          <Typography variant="caption" sx={{ color: 'text.secondary', mr: 1 }}>
            {liked ? comment.likes + 1 : comment.likes}
          </Typography>
          <IconButton size="small" sx={{ color: 'text.secondary' }}>
            <ThumbDownIcon sx={{ fontSize: 16 }} />
          </IconButton>
          <Button size="small" sx={{ color: 'text.secondary', textTransform: 'none', fontSize: '0.75rem', ml: 0.5 }}>
            Reply
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

export default function VideoDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();

  const [video, setVideo] = useState(null);
  const [channel, setChannel] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [subscribed, setSubscribed] = useState(false);
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [descExpanded, setDescExpanded] = useState(false);
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    setLoading(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const timer = setTimeout(() => {
      const v = getVideoById(id);
      if (!v) { navigate('/'); return; }
      setVideo(v);
      setChannel(getChannelById(v.channelId));
      setRelated(getRelatedVideos(id, 10));
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [id]);

  if (loading || !video) {
    return (
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Box sx={{ bgcolor: '#111', borderRadius: 2, aspectRatio: '16/9', mb: 2 }} />
          <VideoRowSkeleton count={3} />
        </Grid>
        <Grid item xs={12} md={4}>
          <VideoRowSkeleton count={8} />
        </Grid>
      </Grid>
    );
  }

  const likeCount = parseInt(video.likes.replace('K', '000').replace('M', '000000')) || 0;

  return (
    <Grid container spacing={3}>
      {/* Main column */}
      <Grid item xs={12} md={8}>
        {/* Video player */}
        <VideoPlayer videoId={null} title={video.title} />

        {/* Title */}
        <Typography variant="h6" sx={{ fontWeight: 700, mt: 2, mb: 1.5, lineHeight: 1.4 }}>
          {video.title}
        </Typography>

        {/* Channel info + actions */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 2 }}>
          {/* Channel */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Avatar
              src={channel?.avatar}
              sx={{ width: 42, height: 42, cursor: 'pointer' }}
              onClick={() => navigate(`/channel/${channel?.id}`)}
            />
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: 700, cursor: 'pointer', '&:hover': { color: 'text.secondary' } }}
                  onClick={() => navigate(`/channel/${channel?.id}`)}
                >
                  {channel?.name}
                </Typography>
                {channel?.verified && <VerifiedIcon sx={{ fontSize: 14, color: 'text.secondary' }} />}
              </Box>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {channel?.subscribers} subscribers
              </Typography>
            </Box>
            <Button
              id={`subscribe-btn-detail`}
              variant={subscribed ? 'outlined' : 'contained'}
              size="small"
              onClick={() => setSubscribed((s) => !s)}
              sx={{
                ml: 1,
                borderRadius: '20px',
                textTransform: 'none',
                fontWeight: 600,
                bgcolor: subscribed ? 'transparent' : '#FF0000',
                '&:hover': { bgcolor: subscribed ? 'transparent' : '#CC0000' },
              }}
              startIcon={subscribed ? <BellIcon sx={{ fontSize: 16 }} /> : null}
            >
              {subscribed ? 'Subscribed' : 'Subscribe'}
            </Button>
          </Box>

          {/* Like / Dislike / Share */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                bgcolor: theme.palette.mode === 'dark' ? '#272727' : '#f2f2f2',
                borderRadius: '20px',
                overflow: 'hidden',
              }}
            >
              <Button
                id="like-btn"
                startIcon={<ThumbUpIcon />}
                onClick={() => { setLiked((l) => !l); if (disliked) setDisliked(false); }}
                sx={{
                  color: liked ? 'primary.main' : 'text.primary',
                  textTransform: 'none',
                  borderRadius: 0,
                  px: 2,
                  fontWeight: 600,
                }}
              >
                {video.likes}
              </Button>
              <Divider orientation="vertical" flexItem sx={{ my: 0.75 }} />
              <IconButton
                id="dislike-btn"
                size="small"
                onClick={() => { setDisliked((d) => !d); if (liked) setLiked(false); }}
                sx={{ color: disliked ? 'primary.main' : 'text.primary', px: 1.5 }}
              >
                <ThumbDownIcon />
              </IconButton>
            </Box>
            <Button
              id="share-btn"
              startIcon={<ShareIcon />}
              sx={{
                bgcolor: theme.palette.mode === 'dark' ? '#272727' : '#f2f2f2',
                color: 'text.primary',
                borderRadius: '20px',
                textTransform: 'none',
                fontWeight: 600,
                px: 2,
              }}
            >
              Share
            </Button>
            <IconButton sx={{ bgcolor: theme.palette.mode === 'dark' ? '#272727' : '#f2f2f2', color: 'text.primary' }}>
              <MoreHorizIcon />
            </IconButton>
          </Box>
        </Box>

        {/* Description box */}
        <Box
          sx={{
            bgcolor: theme.palette.mode === 'dark' ? '#272727' : '#f2f2f2',
            borderRadius: 2,
            p: 2,
            mb: 3,
            cursor: 'pointer',
          }}
          onClick={() => setDescExpanded((e) => !e)}
        >
          <Box sx={{ display: 'flex', gap: 1.5, mb: 0.5, flexWrap: 'wrap' }}>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              {video.views} views
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              {video.uploadTime}
            </Typography>
            {video.tags.map((tag) => (
              <Typography key={tag} variant="body2" sx={{ color: 'primary.main', fontWeight: 500 }}>
                #{tag}
              </Typography>
            ))}
          </Box>
          <Collapse in={descExpanded} collapsedSize={52}>
            <Typography variant="body2" sx={{ color: 'text.secondary', whiteSpace: 'pre-line', lineHeight: 1.8 }}>
              {video.description}
            </Typography>
          </Collapse>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.8rem' }}>
              {descExpanded ? 'Show less' : 'Show more'}
            </Typography>
            {descExpanded ? <ExpandLessIcon fontSize="small" /> : <ExpandMoreIcon fontSize="small" />}
          </Box>
        </Box>

        {/* Comments */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
            {video.comments.length + 1234} Comments
          </Typography>

          {/* Comment input */}
          <Box sx={{ display: 'flex', gap: 1.5, mb: 4 }}>
            <Avatar sx={{ width: 36, height: 36, bgcolor: 'primary.main', fontWeight: 700 }}>A</Avatar>
            <Box sx={{ flex: 1 }}>
              <TextField
                id="comment-input"
                placeholder="Add a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                variant="standard"
                fullWidth
                sx={{
                  '& .MuiInput-root': { color: 'text.primary', fontSize: '0.9rem' },
                  '& .MuiInput-underline:before': { borderColor: 'divider' },
                  '& .MuiInput-underline:hover:before': { borderColor: 'text.secondary' },
                  '& .MuiInput-underline:after': { borderColor: 'primary.main' },
                }}
              />
              {commentText && (
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, mt: 1 }}>
                  <Button size="small" onClick={() => setCommentText('')} sx={{ color: 'text.secondary', textTransform: 'none' }}>
                    Cancel
                  </Button>
                  <Button
                    size="small"
                    variant="contained"
                    sx={{ borderRadius: '20px', textTransform: 'none', fontWeight: 600 }}
                  >
                    Comment
                  </Button>
                </Box>
              )}
            </Box>
          </Box>

          {/* Comment list */}
          {video.comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} />
          ))}
        </Box>
      </Grid>

      {/* Sidebar: related videos */}
      <Grid item xs={12} md={4}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
          Up next
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          {related.map((v) => (
            <VideoCard key={v.id} video={v} horizontal />
          ))}
        </Box>
      </Grid>
    </Grid>
  );
}
