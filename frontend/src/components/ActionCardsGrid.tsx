import React from 'react';
import type { SvgIconProps } from '@mui/material';
import { Box } from '@mui/material';
import ActionCard from './ActionCard';

interface ActionButton {
  icon: React.ComponentType<SvgIconProps>;
  label: string;
  color: string;
}

interface ActionCardsGridProps {
  buttons: ActionButton[];
}

const ActionCardsGrid: React.FC<ActionCardsGridProps> = ({ buttons }) => {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' },
        gap: 3,
        mt: 4,
        maxWidth: 1200,
      }}
    >
      {buttons.map((button, index) => (
        <ActionCard key={index} icon={button.icon} label={button.label} color={button.color} />
      ))}
    </Box>
  );
};

export default ActionCardsGrid;
