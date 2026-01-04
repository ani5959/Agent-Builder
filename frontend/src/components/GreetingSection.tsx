import React from 'react';
import { Box, Typography } from '@mui/material';

const GreetingSection: React.FC = () => {
  return (
    <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', mb: 4 }}>
      <Typography
        variant="body2"
        sx={{
          color: '#999',
          mb: 3,
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          fontSize: '0.95rem',
          fontWeight: 500,
        }}
      >
        <span style={{ fontSize: '1.2rem' }}>✨</span>
        Hi Aniruddha
      </Typography>
      <Typography
        variant="h3"
        component="h1"
        sx={{
          fontWeight: 800,
          color: '#fff',
          mb: 8,
          fontSize: { xs: '2.2rem', md: '4rem' },
          background: 'linear-gradient(135deg, #5865f2 0%, #7289da 50%, #8c9ff2 100%)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          lineHeight: 1.15,
          maxWidth: 900,
          letterSpacing: '-0.5px',
        }}
      >
        Happy New Year! Let's make it your best yet
      </Typography>
    </Box>
  );
};

export default GreetingSection;
