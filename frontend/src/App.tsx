import { CssBaseline, Box, useTheme, useMediaQuery } from "@mui/material";
import { ThemeProvider } from "./features/ThemeContext";
import ResponsiveAppBar from "./components/ResponsiveAppBar";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";

function AppContent() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <>
      <CssBaseline />
      <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh", bgcolor: "background.default" }}>
        {/* App Bar */}
          <ResponsiveAppBar />

          {/* Main Content Area */}
          <Box sx={{ display: "flex", flex: 1 }}>
            {/* Sidebar - Desktop */}
            {!isMobile && (
              <Box
                sx={{
                  overflowY: "auto",
                  // The Sidebar component now manages its own width, background, and hover transitions
                  // So we remove these properties from the parent Box
                  borderRight: "none", // Remove redundant border
                  flexShrink: 0, // Prevent sidebar from shrinking
                }}
              >
                <Sidebar />
              </Box>
            )}

          {/* Main Content */}
          <MainContent />
        </Box>
      </Box>
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
