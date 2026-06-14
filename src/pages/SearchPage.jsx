import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Box, Typography, Grid, Divider } from '@mui/material';
import VideoCard from '../components/VideoCard';
import ChannelCard from '../components/ChannelCard';
import { VideoGridSkeleton } from '../components/Loader';
import { searchVideos, channels } from '../data/mockData';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const [loading, setLoading] = useState(true);
  const [videoResults, setVideoResults] = useState([]);
  const [channelResults, setChannelResults] = useState([]);

  useEffect(() => {
    setLoading(true);
    window.scrollTo({ top: 0 });
    const timer = setTimeout(() => {
      const vids = searchVideos(query);
      const chs = channels.filter(
        (c) =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.handle.toLowerCase().includes(query.toLowerCase())
      );
      setVideoResults(vids);
      setChannelResults(chs);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 3, color: 'text.secondary', fontWeight: 400 }}>
        {loading ? 'Searching...' : (
          videoResults.length + channelResults.length === 0
            ? `No results for "${query}"`
            : `Search results for "${query}"`
        )}
      </Typography>

      {loading ? (
        <VideoGridSkeleton count={8} />
      ) : (
        <>
          {/* Channel results */}
          {channelResults.length > 0 && (
            <Box sx={{ mb: 4 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                Channels
              </Typography>
              <Grid container spacing={2}>
                {channelResults.map((ch) => (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={ch.id}>
                    <ChannelCard channel={ch} />
                  </Grid>
                ))}
              </Grid>
              <Divider sx={{ my: 3 }} />
            </Box>
          )}

          {/* Video results */}
          {videoResults.length > 0 ? (
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                Videos {videoResults.length > 0 && `(${videoResults.length})`}
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {videoResults.map((v) => (
                  <VideoCard key={v.id} video={v} horizontal={false} />
                ))}
              </Box>
            </Box>
          ) : channelResults.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 10 }}>
              <Typography variant="h5" sx={{ color: 'text.secondary', mb: 1 }}>
                🔍 No results found
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Try different keywords or check for spelling errors
              </Typography>
            </Box>
          ) : null}
        </>
      )}
    </Box>
  );
}
