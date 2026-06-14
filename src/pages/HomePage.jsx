import React, { useState, useEffect } from 'react';
import { Grid, Box, Typography } from '@mui/material';
import VideoCard from '../components/VideoCard';
import CategoryPills from '../components/CategoryPills';
import { VideoGridSkeleton } from '../components/Loader';
import { videos, categories } from '../data/mockData';

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [displayedVideos, setDisplayedVideos] = useState([]);

  // Simulate loading
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const filtered =
        selectedCategory === 'All'
          ? videos
          : videos.filter((v) => v.category === selectedCategory);
      setDisplayedVideos(filtered);
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [selectedCategory]);

  return (
    <Box>
      {/* Category pills sticky under navbar */}
      <Box
        sx={{
          position: 'sticky',
          top: 64,
          zIndex: 10,
          bgcolor: 'background.default',
          py: 1,
          mb: 2,
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <CategoryPills
          categories={categories}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />
      </Box>

      {loading ? (
        <VideoGridSkeleton count={12} />
      ) : displayedVideos.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 10 }}>
          <Typography variant="h5" sx={{ color: 'text.secondary', mb: 1 }}>
            No videos in this category yet
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Try selecting a different category
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={2}>
          {displayedVideos.map((video) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={video.id}>
              <VideoCard video={video} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
