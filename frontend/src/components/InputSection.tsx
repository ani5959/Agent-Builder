import React from 'react';
import {
  Box,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  Container,
  Paper,
  Tooltip,
  Chip,
  Stack,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import TuneIcon from '@mui/icons-material/Tune';
import MicIcon from '@mui/icons-material/Mic';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import { useThemeContext } from '../features/ThemeContext';

interface InputSectionProps {
  message: string;
  onMessageChange: (value: string) => void;
}

const InputSection: React.FC<InputSectionProps> = ({ message, onMessageChange }) => {
  const { isDarkMode } = useThemeContext();
  const isDark = isDarkMode;
  
  return (
    <Paper
      sx={{
        bgcolor: 'transparent',
        borderTop: 'none',
        p: { xs: 2.5, md: 4 },
        boxShadow: 'none',
      }}
    >
      <Container maxWidth="lg">
        <Stack spacing={2.5}>
          {/* Input Field */}
          <TextField
            fullWidth
            placeholder="Ask Gemini 3"
            value={message}
            onChange={(e) => onMessageChange(e.target.value)}
            variant="outlined"
            size="medium"
            sx={{
              '& .MuiOutlinedInput-root': {
                bgcolor: isDark ? 'rgba(20, 20, 20, 0.6)' : 'rgba(240, 240, 240, 0.8)',
                border: `1.5px solid ${isDark ? 'rgba(88, 101, 242, 0.2)' : 'rgba(88, 101, 242, 0.3)'}`,
                borderRadius: '16px',
                color: isDark ? '#fff' : '#000',
                fontSize: '0.95rem',
                transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                '&:hover': {
                  border: `1.5px solid ${isDark ? 'rgba(88, 101, 242, 0.4)' : 'rgba(88, 101, 242, 0.5)'}`,
                  bgcolor: isDark ? 'rgba(25, 25, 25, 0.8)' : 'rgba(255, 255, 255, 0.9)',
                },
                '&.Mui-focused': {
                  border: '1.5px solid #5865f2',
                  bgcolor: isDark ? 'rgba(30, 30, 30, 0.9)' : 'rgba(255, 255, 255, 0.95)',
                  boxShadow: '0 0 12px rgba(88, 101, 242, 0.2), inset 0 0 8px rgba(88, 101, 242, 0.05)',
                },
              },
              '& .MuiOutlinedInput-input': {
                py: 2,
                '&::placeholder': {
                  color: isDark ? '#666' : '#aaa',
                  opacity: 1,
                },
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Tooltip title="Voice input">
                    <IconButton
                      size="small"
                      edge="start"
                      sx={{
                        color: isDark ? '#999' : '#aaa',
                        mr: 1,
                        transition: 'all 0.2s ease',
                        '&:hover': { color: '#5865f2', bgcolor: 'rgba(88, 101, 242, 0.15)' },
                      }}
                    >
                      <MicIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <Stack direction="row" spacing={0.5} sx={{ mr: 1 }}>
                    <Tooltip title="Attach file">
                      <IconButton
                        edge="end"
                        size="small"
                        sx={{
                          color: isDark ? '#999' : '#aaa',
                          transition: 'all 0.2s ease',
                          '&:hover': { color: '#5865f2', bgcolor: 'rgba(88, 101, 242, 0.2)' },
                        }}
                      >
                        <AttachFileIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Send message">
                      <IconButton
                        edge="end"
                        size="small"
                        sx={{
                          color: message ? '#5865f2' : '#666',
                          transition: 'all 0.2s ease',
                          '&:hover': { color: '#fff', bgcolor: 'rgba(88, 101, 242, 0.2)' },
                        }}
                      >
                        <SendIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </InputAdornment>
              ),
            }}
            multiline
            maxRows={4}
          />

          {/* Footer Controls */}
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{
              justifyContent: 'space-between',
              alignItems: { xs: 'stretch', sm: 'center' },
            }}
          >
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Tooltip title="Open tools and settings">
                <Button
                  startIcon={<TuneIcon />}
                  variant="text"
                  size="small"
                  sx={{
                    textTransform: 'none',
                    color: '#999',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      bgcolor: 'rgba(88, 101, 242, 0.1)',
                      color: '#5865f2',
                    },
                  }}
                >
                  Tools
                </Button>
              </Tooltip>
            </Box>

            {/* Speed Chip */}
            <Chip
              label="Fast ⚡"
              size="small"
              variant="outlined"
              sx={{
                borderColor: 'rgba(88, 101, 242, 0.3)',
                color: '#aaa',
                fontSize: '0.75rem',
                fontWeight: 600,
                transition: 'all 0.2s ease',
                '&:hover': {
                  borderColor: '#5865f2',
                  color: '#5865f2',
                  bgcolor: 'rgba(88, 101, 242, 0.1)',
                },
              }}
            />
          </Stack>
        </Stack>
      </Container>
    </Paper>
  );
};

export default InputSection;
