import React, { useRef, useState } from 'react';
import { Box, Chip, IconButton, useTheme } from '@mui/material';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';

export default function CategoryPills({ categories, selected, onSelect }) {
  const scrollRef = useRef(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);
  const theme = useTheme();

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 240, behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setShowLeft(scrollLeft > 0);
    setShowRight(scrollLeft < scrollWidth - clientWidth - 4);
  };

  return (
    <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
      {/* Left fade + arrow */}
      {showLeft && (
        <Box
          sx={{
            position: 'absolute',
            left: 0,
            zIndex: 2,
            background: theme.palette.mode === 'dark'
              ? 'linear-gradient(to right, #0f0f0f 60%, transparent)'
              : 'linear-gradient(to right, #f9f9f9 60%, transparent)',
            pr: 2,
            height: '100%',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <IconButton
            size="small"
            onClick={() => scroll(-1)}
            sx={{
              bgcolor: theme.palette.mode === 'dark' ? '#303030' : '#e0e0e0',
              '&:hover': { bgcolor: theme.palette.mode === 'dark' ? '#444' : '#ccc' },
            }}
          >
            <ChevronLeft fontSize="small" />
          </IconButton>
        </Box>
      )}

      {/* Chips */}
      <Box
        ref={scrollRef}
        onScroll={handleScroll}
        sx={{
          display: 'flex',
          gap: 1,
          overflowX: 'auto',
          py: 1,
          px: 0.5,
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
          scrollBehavior: 'smooth',
        }}
      >
        {categories.map((cat, i) => (
          <Chip
            id={`category-${cat.toLowerCase().replace(/\s+/g, '-')}`}
            key={cat}
            label={cat}
            onClick={() => onSelect(cat)}
            clickable
            sx={{
              flexShrink: 0,
              fontWeight: selected === cat ? 700 : 400,
              bgcolor: selected === cat
                ? theme.palette.text.primary
                : theme.palette.mode === 'dark' ? '#272727' : '#e5e5e5',
              color: selected === cat
                ? theme.palette.background.default
                : theme.palette.text.primary,
              border: 'none',
              borderRadius: '8px',
              transition: 'all 0.2s ease',
              '&:hover': {
                bgcolor: selected === cat
                  ? theme.palette.text.primary
                  : theme.palette.mode === 'dark' ? '#3f3f3f' : '#d5d5d5',
                transform: 'translateY(-1px)',
              },
            }}
          />
        ))}
      </Box>

      {/* Right fade + arrow */}
      {showRight && (
        <Box
          sx={{
            position: 'absolute',
            right: 0,
            zIndex: 2,
            background: theme.palette.mode === 'dark'
              ? 'linear-gradient(to left, #0f0f0f 60%, transparent)'
              : 'linear-gradient(to left, #f9f9f9 60%, transparent)',
            pl: 2,
            height: '100%',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <IconButton
            size="small"
            onClick={() => scroll(1)}
            sx={{
              bgcolor: theme.palette.mode === 'dark' ? '#303030' : '#e0e0e0',
              '&:hover': { bgcolor: theme.palette.mode === 'dark' ? '#444' : '#ccc' },
            }}
          >
            <ChevronRight fontSize="small" />
          </IconButton>
        </Box>
      )}
    </Box>
  );
}
