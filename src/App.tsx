import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box } from '@mui/material';

import Header from './components/common/Header';
import Sidebar from './components/common/Sidebar';
import Home from './pages/Home';
import Deposit from './pages/Deposit';
import Loan from './pages/Loan';
import Summary from './pages/Summary';

const drawerWidth = 200;

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
            retry: 1,
            staleTime: 5 * 60 * 1000,
        },
    },
});

const theme = createTheme({
    palette: {
        primary: {
            main: '#1a237e',
            light: '#534bae',
            dark: '#000051',
        },
        secondary: {
            main: '#ff9800',
            light: '#ffc947',
            dark: '#c66900',
        },
        background: {
            default: '#f5f5f5',
        },
    },
});

function App() {
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <Router>
                    <Box sx={{ display: 'flex', height: '100vh' }}>
                        <Header toggleSidebar={handleDrawerToggle} />
                        <Sidebar mobileOpen={mobileOpen} onClose={handleDrawerToggle} />
                        <Box
                            component="main"
                            sx={{
                                flexGrow: 1,
                                // Change these values to 2px
                                width: { sm: `calc(100% - 2px)` },     // Changed from 200px to 2px
                                ml: { sm: `2px` },                      // Changed from 200px to 2px
                                mt: '64px',
                                height: 'calc(100vh - 64px)',
                                overflow: 'auto',
                                bgcolor: '#f5f5f5',
                            }}
                        >
                            <Routes>
                                <Route path="/" element={<Home />} />
                                <Route path="/deposit" element={<Deposit />} />
                                <Route path="/loan" element={<Loan />} />
                                <Route path="/summary" element={<Summary />} />
                            </Routes>
                        </Box>
                    </Box>
                </Router>
            </ThemeProvider>
            <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
    );
}

export default App;