import React from 'react';
import type { SvgIconProps } from '@mui/material';
import { Card, CardContent, CardActionArea, Paper, Typography, Tooltip } from '@mui/material';

interface ActionCardProps {
  icon: React.ComponentType<SvgIconProps>;
  label: string;
  color: string;
}

const ActionCard: React.FC<ActionCardProps> = ({ icon: Icon, label, color }) => {
  return (
    <Tooltip title={`Try: ${label}`} arrow placement="top">
      <CardActionArea component="div">
        <Card
          sx={{
            bgcolor: 'rgba(255, 255, 255, 0.03)',
            border: '1.5px solid rgba(255, 255, 255, 0.08)',
            cursor: 'pointer',
            transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
            height: '100%',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: '-50%',
              left: '-50%',
              width: '200%',
              height: '200%',
              background: `radial-gradient(circle, ${color}10 0%, transparent 70%)`,
              opacity: 0,
              transition: 'opacity 0.4s ease',
            },
            '&:hover': {
              bgcolor: 'rgba(255, 255, 255, 0.06)',
              border: `1.5px solid ${color}80`,
              transform: 'translateY(-8px) scale(1.02)',
              boxShadow: `0 16px 40px rgba(${parseInt(color.slice(1, 3), 16)}, ${parseInt(color.slice(3, 5), 16)}, ${parseInt(color.slice(5, 7), 16)}, 0.3), inset 0 0 20px ${color}15`,
              '&::before': {
                opacity: 1,
              },
            },
          }}
        >
          <CardContent
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2.5,
              p: 3.5,
              textAlign: 'center',
            }}
          >
            <Paper
              sx={{
                width: 64,
                height: 64,
                borderRadius: '16px',
                background: `linear-gradient(135deg, ${color}35 0%, ${color}15 100%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: `0 8px 20px rgba(${parseInt(color.slice(1, 3), 16)}, ${parseInt(color.slice(3, 5), 16)}, ${parseInt(color.slice(5, 7), 16)}, 0.2)`,
                transition: 'all 0.4s ease',
                border: `1px solid ${color}30`,
              }}
            >
              <Icon sx={{ color: color, fontSize: 36 }} />
            </Paper>
            <Typography
              variant="body2"
              sx={{
                color: '#fff',
                fontWeight: 700,
                fontSize: '0.95rem',
                letterSpacing: '0.3px',
              }}
            >
              {label}
            </Typography>
          </CardContent>
        </Card>
      </CardActionArea>
    </Tooltip>
  );
};

export default ActionCard;
