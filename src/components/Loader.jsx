import React from 'react';
import { Grid, Skeleton, Box } from '@mui/material';

export function VideoGridSkeleton({ count = 12 }) {
  return (
    <Grid container spacing={2}>
      {Array.from({ length: count }).map((_, i) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={i}>
          <Box>
            <Skeleton variant="rectangular" width="100%" sx={{ aspectRatio: '16/9', borderRadius: 2 }} animation="wave" />
            <Box sx={{ display: 'flex', gap: 1.5, mt: 1.5 }}>
              <Skeleton variant="circular" width={36} height={36} animation="wave" />
              <Box sx={{ flex: 1 }}>
                <Skeleton variant="text" width="90%" height={18} animation="wave" />
                <Skeleton variant="text" width="60%" height={16} animation="wave" />
                <Skeleton variant="text" width="40%" height={14} animation="wave" />
              </Box>
            </Box>
          </Box>
        </Grid>
      ))}
    </Grid>
  );
}

export function VideoRowSkeleton({ count = 8 }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      {Array.from({ length: count }).map((_, i) => (
        <Box key={i} sx={{ display: 'flex', gap: 1.5 }}>
          <Skeleton variant="rectangular" width={168} height={94} sx={{ borderRadius: 1.5, flexShrink: 0 }} animation="wave" />
          <Box sx={{ flex: 1 }}>
            <Skeleton variant="text" width="85%" animation="wave" />
            <Skeleton variant="text" width="55%" animation="wave" />
            <Skeleton variant="text" width="40%" animation="wave" />
          </Box>
        </Box>
      ))}
    </Box>
  );
}
