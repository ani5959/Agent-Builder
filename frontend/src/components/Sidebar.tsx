import React from 'react';
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Typography,
  IconButton,
  Paper,
  Badge,
  Tooltip,
  Button,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import ArchiveOutlinedIcon from '@mui/icons-material/ArchiveOutlined';
import { useThemeContext } from '../features/ThemeContext';

interface SidebarProps {
  // No longer needed as sidebar manages its own hover state
}

const Sidebar: React.FC<SidebarProps> = () => {
  const { isDarkMode } = useThemeContext();
  const [isHovered, setIsHovered] = React.useState(false);

  // The sidebar is collapsed when not hovered
  const isCollapsed = !isHovered;

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  const menuSections = [
    {
      title: 'My stuff',
      items: [
        { label: 'Recent', icon: ChatBubbleOutlineIcon, badge: 3 },
        { label: 'Saved', icon: BookmarkBorderIcon, badge: 0 },
        { label: 'Archived', icon: ArchiveOutlinedIcon, badge: 0 },
      ],
    }
  ];

  const drawerContent = (
    <Paper
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      sx={{
        width: isCollapsed ? 80 : 360,
        py: 2,
        bgcolor: isDarkMode ? '#ffffff1a' : '#f9f9f9',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: isCollapsed ? 'center' : 'stretch',
        boxShadow: isHovered ? '10px 0 30px rgba(0,0,0,0.2)' : 'none',
        borderRadius: 0,
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        zIndex: 1201,
        position: 'relative',
        overflowX: 'hidden',
        borderRight: isCollapsed ? 'none' : '1px solid #ffffff1a',
      }}
    >
        <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%', px: isCollapsed ? 0 : 2, mb: 1 }}>
          {!isCollapsed && (
            <Button
              fullWidth
              startIcon={<AddIcon />}
              variant="contained"
              size="medium"
              sx={{
                textTransform: 'none',
                background: 'linear-gradient(135deg, #5865f2 0%, #7289da 100%)',
                color: '#fff',
                fontSize: '0.9rem',
                fontWeight: 600,
                py: 1.2,
                borderRadius: '10px',
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: 'linear-gradient(135deg, #6b77faff 0%, #8297e3 100%)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 6px 20px rgba(88, 101, 242, 0.4)',
                },
              }}
            >
              New Chat
            </Button>
          )}
          {isCollapsed && (
            <Tooltip title="New Chat">
              <IconButton
                size="large"
                sx={{
                  width: 50,
                  height: 50,
                  background: 'linear-gradient(135deg, #5865f2 0%, #7289da 100%)',
                  color: '#fff',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #6b77fa 0%, #8297e3 100%)',
                    transform: 'scale(1.05)',
                  },
                }}
              >
                <AddIcon />
              </IconButton>
            </Tooltip>
          )}
        </Box>

      <Divider sx={{ width: isCollapsed ? '60%' : '100%', my: 2, bgcolor: isDarkMode ? '#ffffff1a' : 'rgba(0, 0, 0, 0.1)', transition: 'width 0.3s ease' }} />

      {/* Menu Sections */}
      <Box sx={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
        {menuSections.map((section, index) => (
          <Box key={index} sx={{ mb: 2 }}>
            {!isCollapsed && (
              <Typography
                variant="caption"
                sx={{
                  display: "block",
                  px: 2,
                  py: 1.5,
                  color: isDarkMode ? "#aaa" : "#666", // Dynamic color
                  fontWeight: 700,
                  textTransform: "uppercase",
                  fontSize: "0.75rem",
                  letterSpacing: "0.8px",
                  whiteSpace: "nowrap"
                }}
              >
                {section.title}
              </Typography>
            )}
            <List sx={{ width: '100%', py: 0, px: isCollapsed ? 0 : 1 }}>
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <ListItem key={item.label} disablePadding sx={{ display: 'flex', justifyContent: 'center' }}>
                    <Tooltip title={isCollapsed ? item.label : ""} placement="right">
                      <ListItemButton
                        sx={{
                          px: isCollapsed ? 0 : 2,
                          py: 1.2,
                          borderRadius: '10px',
                          my: 0.75,
                          width: isCollapsed ? '50px' : '100%',
                          justifyContent: isCollapsed ? 'center' : 'flex-start',
                          transition: 'all 0.2s ease',
                          '&:hover': {
                            bgcolor: 'rgba(88, 101, 242, 0.15)',
                            transform: isCollapsed ? 'none' : 'translateX(4px)',
                          },
                          '&.Mui-selected': {
                            bgcolor: 'rgba(88, 101, 242, 0.2)',
                          },
                        }}
                      >
                          <ListItemIcon sx={{ minWidth: isCollapsed ? 0 : 40, color: isDarkMode ? '#aaa' : '#666', justifyContent: 'center' }}>
                            <Badge
                            badgeContent={item.badge}
                            color="error"
                            overlap="circular"
                            sx={{
                              '& .MuiBadge-badge': {
                                bgcolor: '#ef4444',
                                color: '#fff',
                                fontSize: '0.65rem',
                                minWidth: 16,
                                height: 16,
                                padding: '0 4px',
                              },
                            }}
                          >
                            <Icon sx={{ fontSize: 20 }} />
                          </Badge>
                        </ListItemIcon>
                        {!isCollapsed && (
                          <ListItemText
                            primary={item.label}
                            primaryTypographyProps={{
                              sx: { fontSize: '0.875rem', color: isDarkMode ? '#ccc' : '#333', fontWeight: 500, whiteSpace: 'nowrap' },
                            }}
                          />
                        )}
                      </ListItemButton>
                    </Tooltip>
                  </ListItem>
                );
              })}
            </List>
            {!isCollapsed && index < menuSections.length - 1 && (
              <Divider sx={{ my: 1.5, mx: 1, bgcolor: isDarkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)' }} />
            )}
          </Box>
        ))}
      </Box>
    </Paper>
  );

  return <Box sx={{ display: { xs: 'none', md: 'block' } }}>{drawerContent}</Box>;
};

export default Sidebar;
