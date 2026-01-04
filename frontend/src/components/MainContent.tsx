import React from 'react';
import type { SvgIconProps } from '@mui/material';
import { Box, Container } from '@mui/material';
import ImageIcon from '@mui/icons-material/Image';
import EditIcon from '@mui/icons-material/Edit';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import GreetingSection from './GreetingSection';
import ActionCardsGrid from './ActionCardsGrid';
import InputSection from './InputSection';

const MainContent: React.FC = () => {
  const [message, setMessage] = React.useState('');

  const actionButtons: Array<{ icon: React.ComponentType<SvgIconProps>; label: string; color: string }> = [
    {
      icon: ImageIcon,
      label: 'Create image',
      color: '#8b5cf6',
    },
    {
      icon: EditIcon,
      label: 'Write anything',
      color: '#06b6d4',
    },
    {
      icon: MenuBookIcon,
      label: 'Help me learn',
      color: '#ec4899',
    },
    {
      icon: EmojiEventsIcon,
      label: 'Boost my day',
      color: '#f59e0b',
    },
  ];

  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
        minHeight: 0, // Ensure it doesn't force a minimum height beyond its content
        // The flex: 1 property on the parent Box in App.tsx will ensure it takes available space
      }}
    >
      {/* Main Container */}
      <Container
        maxWidth="lg"
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          py: { xs: 2, md: 4 },
          px: { xs: 2, md: 4 },
        }}
      >
        <GreetingSection />
        <ActionCardsGrid buttons={actionButtons} />
      </Container>

      <InputSection message={message} onMessageChange={setMessage} />
    </Box>
  );
};

export default MainContent;
