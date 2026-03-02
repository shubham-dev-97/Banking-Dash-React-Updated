import React from 'react';
import { AppBar, Toolbar, Typography, Box, IconButton, Badge, Avatar } from '@mui/material';
import { Notifications, Menu as MenuIcon } from '@mui/icons-material';
import { useLocation } from 'react-router-dom';

interface HeaderProps {
    toggleSidebar?: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
    const location = useLocation();
    
    // Get current page title based on path
    const getPageTitle = () => {
        const path = location.pathname;
        switch(path) {
            case '/':
                return 'Home';
            case '/deposit':
                return 'Deposit Analysis';
            case '/loan':
                return 'Loan Analysis';
            case '/summary':
                return 'Banking Summary';
            default:
                return 'Banking Dashboard';
        }
    };

    return (
        <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, bgcolor: '#1a237e' }}>
            <Toolbar>
                <IconButton
                    color="inherit"
                    aria-label="open drawer"
                    edge="start"
                    onClick={toggleSidebar}
                    sx={{ mr: 2, display: { sm: 'none' } }}
                >
                    <MenuIcon />
                </IconButton>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
                    {getPageTitle()}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <IconButton color="inherit">
                        <Badge badgeContent={3} color="error">
                            <Notifications />
                        </Badge>
                    </IconButton>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Avatar sx={{ width: 32, height: 32, bgcolor: '#ff9800' }}>A</Avatar>
                        <Typography variant="body2" sx={{ display: { xs: 'none', sm: 'block' } }}>
                            Admin User
                        </Typography>
                    </Box>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Header;