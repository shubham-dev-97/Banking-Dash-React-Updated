import React from 'react';
import {
    Drawer, List, ListItem, ListItemIcon, ListItemText,
    Toolbar, Box, Divider, Typography, IconButton,
    useTheme, useMediaQuery
} from '@mui/material';
import {
    Home as HomeIcon,
    AccountBalance as DepositIcon,
    TrendingUp as LoanIcon,
    Assessment as SummaryIcon
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

const drawerWidth = 200; // Reduced from 260 to 200

interface SidebarProps {
    mobileOpen: boolean;
    onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onClose }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    const menuItems = [
        { text: 'Home', icon: <HomeIcon />, path: '/' },
        { text: 'Deposit', icon: <DepositIcon />, path: '/deposit' },
        { text: 'Loan', icon: <LoanIcon />, path: '/loan' },
        { text: 'Summary', icon: <SummaryIcon />, path: '/summary' },
    ];

    const handleNavigation = (path: string) => {
        navigate(path);
        if (isMobile) {
            onClose();
        }
    };

    const drawer = (
        <>
            <Toolbar>
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1a237e', fontSize: '1.1rem' }}>
                    Bank<span style={{ color: '#ff9800' }}>Dash</span>
                </Typography>
            </Toolbar>
            <Divider />
            <Box sx={{ overflow: 'auto', mt: 1 }}>
                <List dense> {/* Added dense prop for compact list */}
                    {menuItems.map((item) => (
                        <ListItem
                            key={item.text}
                            onClick={() => handleNavigation(item.path)}
                            sx={{
                                mb: 0.5,
                                mx: 1,
                                borderRadius: 1,
                                py: 0.8, // Reduced padding
                                bgcolor: location.pathname === item.path ? '#e3f2fd' : 'transparent',
                                color: location.pathname === item.path ? '#1976d2' : 'inherit',
                                '&:hover': {
                                    bgcolor: location.pathname === item.path ? '#bbdefb' : '#eeeeee',
                                    cursor: 'pointer'
                                },
                                '& .MuiListItemIcon-root': {
                                    color: location.pathname === item.path ? '#1976d2' : '#757575',
                                    minWidth: 36, // Reduced icon width
                                },
                                '& .MuiListItemText-primary': {
                                    fontSize: '0.9rem', // Smaller font
                                }
                            }}
                        >
                            <ListItemIcon>{item.icon}</ListItemIcon>
                            <ListItemText primary={item.text} />
                        </ListItem>
                    ))}
                </List>
            </Box>
        </>
    );

    return (
        <Box
            component="nav"
            sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
        >
            {/* Mobile drawer */}
            <Drawer
                variant="temporary"
                open={mobileOpen}
                onClose={onClose}
                ModalProps={{
                    keepMounted: true,
                }}
                sx={{
                    display: { xs: 'block', sm: 'none' },
                    '& .MuiDrawer-paper': { 
                        boxSizing: 'border-box', 
                        width: drawerWidth,
                        bgcolor: '#f5f5f5'
                    },
                }}
            >
                {drawer}
            </Drawer>
            
            {/* Desktop drawer */}
            <Drawer
                variant="permanent"
                sx={{
                    display: { xs: 'none', sm: 'block' },
                    '& .MuiDrawer-paper': { 
                        boxSizing: 'border-box', 
                        width: drawerWidth,
                        bgcolor: '#f5f5f5',
                        borderRight: '1px solid #e0e0e0'
                    },
                }}
                open
            >
                {drawer}
            </Drawer>
        </Box>
    );
};

export default Sidebar;