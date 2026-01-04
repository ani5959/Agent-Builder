import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import Tooltip from '@mui/material/Tooltip';
import { useThemeContext } from '../features/ThemeContext';


const pages = ['Chat', 'Create Agent'];

const reactLogo = "https://www.gstatic.com/lamda/images/gemini_sparkle_aurora_33f86dc0c0257da337c63.svg";

interface ResponsiveAppBarProps {
  sidebarCollapsed?: boolean;
  onSidebarToggle?: (collapsed: boolean) => void;
}

function ResponsiveAppBar({}: ResponsiveAppBarProps) {
  const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);
  const [isAnimating, setIsAnimating] = React.useState(true);
  const { isDarkMode, toggleTheme } = useThemeContext();

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(false); // Stop animation after 5 seconds
    }, 6000);
    return () => clearTimeout(timer); // Cleanup on unmount
  }, []);

  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };



  return (
    <AppBar 
      position="static" 
      sx={{ 
        backgroundColor: isDarkMode ? 'rgba(10, 10, 10, 0.95)' : 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(88, 101, 242, 0.15)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
      }}
    >
      <Toolbar disableGutters sx={{ px: { xs: 2, md: 3 }, width: '100%', display: 'flex', alignItems: 'center' }}>
          {/* Removed Hamburger icon as requested */}

          {/* Replace AdbIcon with animated SVG for medium+ screens */}
          <Box
            component="img"
            src={reactLogo}
            alt="Logo"
            sx={{
              display: { xs: 'none', md: 'flex' },
              mr: 2,
              width: 32,
              height: 32,
              alignSelf: 'center',
              animation: isAnimating ? 'spin 2s linear infinite, glow 2s ease-in-out infinite' : 'none', // Conditional animation
            }}
          />
          <Typography
            variant="h6"
            noWrap
            component="a"
            href="#app-bar-with-responsive-menu"
            sx={{
              mr: 2,
              display: { xs: 'none', md: 'flex' },
              fontFamily: 'Comfortaa, monospace',
              fontWeight: 700,
              letterSpacing: '.3rem',
              color: isDarkMode ? 'inherit' : '#000',
              textDecoration: 'none',
            }}
          >
            Agent Builder
          </Typography>

          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ 
                display: { xs: 'block', md: 'none' },
                '& .MuiPaper-root': {
                  backgroundColor: isDarkMode ? 'rgba(30, 30, 30, 0.95)' : 'rgba(245, 245, 245, 0.95)',
                  backdropFilter: 'blur(10px)',
                }
              }}
            >
              {pages.map((page) => (
                <MenuItem key={page} onClick={handleCloseNavMenu}>
                  <Typography sx={{ textAlign: 'center' }}>{page}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>
          {/* Replace AdbIcon with animated SVG for small screens */}
          <Box
            component="img"
            src={reactLogo}
            alt="Logo"
            sx={{
              display: { xs: 'flex', md: 'none' },
              mr: 1,
              width: 32,
              height: 32,
              animation: isAnimating ? 'spin 2s linear infinite, glow 2s ease-in-out infinite' : 'none', // Conditional animation
            }}
          />
          <Typography
            variant="h5"
            noWrap
            component="a"
            href="#app-bar-with-responsive-menu"
            sx={{
              mr: 2,
              display: { xs: 'flex', md: 'none' },
              flexGrow: 1,
              fontFamily: 'Comfortaa, monospace',
              fontWeight: 700,
              letterSpacing: '.3rem',
              color: isDarkMode ? 'inherit' : '#000',
              textDecoration: 'none',
            }}
          >
            Agent Builder
          </Typography>
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
            {pages.map((page) => (
              <Button
                key={page}
                onClick={handleCloseNavMenu}
                sx={{ 
                  my: 2, 
                  color: isDarkMode ? 'white' : '#000',
                  display: 'block',
                  textTransform: 'capitalize',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  mx: 1,
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  '&:hover': {
                    color: '#5865f2',
                    bgcolor: 'transparent',
                    '&::after': {
                      width: '100%',
                    }
                  },
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: 0,
                    height: '2px',
                    background: '#5865f2',
                    transition: 'width 0.3s ease',
                  }
                }}
              >
                {page}
              </Button>
            ))}
          </Box>

          {/* Theme Toggle */}
          <Tooltip title={isDarkMode ? "Light Mode" : "Dark Mode"}>
            <IconButton
              onClick={toggleTheme}
              size="large"
              sx={{
                color: isDarkMode ? '#5865f2' : '#666',
                ml: 2,
                transition: 'all 0.3s ease',
                '&:hover': {
                  color: '#5865f2',
                  bgcolor: isDarkMode ? 'rgba(88, 101, 242, 0.1)' : 'rgba(88, 101, 242, 0.15)',
                }
              }}
            >
              {isDarkMode ? <Brightness7Icon /> : <Brightness4Icon />}
            </IconButton>
          </Tooltip>
        </Toolbar>
    </AppBar>
  );
}
export default ResponsiveAppBar;
