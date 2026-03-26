import React from 'react';
import { Box, Drawer, AppBar, Toolbar, List, Typography, Divider, ListItem, ListItemButton, ListItemIcon, ListItemText, IconButton } from '@mui/material';
import { Dashboard, People, CalendarMonth, LocalHospital, Receipt, Science, LocalPharmacy, Logout, AdminPanelSettings } from '@mui/icons-material';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const drawerWidth = 240;

const menuItems = [
  { text: 'Dashboard', icon: <Dashboard />, path: '/', roles: ['SUPER_ADMIN', 'ADMIN', 'GYNECOLOGIST', 'RECEPTIONIST'] },
  { text: 'Patients', icon: <People />, path: '/patients', roles: ['SUPER_ADMIN', 'ADMIN', 'GYNECOLOGIST', 'RECEPTIONIST', 'NURSE'] },
  { text: 'Appointments', icon: <CalendarMonth />, path: '/appointments', roles: ['SUPER_ADMIN', 'ADMIN', 'GYNECOLOGIST', 'RECEPTIONIST'] },
  { text: 'IPD Management', icon: <LocalHospital />, path: '/ipd', roles: ['SUPER_ADMIN', 'ADMIN', 'GYNECOLOGIST', 'NURSE'] },
  { text: 'Lab', icon: <Science />, path: '/lab', roles: ['SUPER_ADMIN', 'ADMIN', 'LAB_TECHNICIAN'] },
  { text: 'Pharmacy', icon: <LocalPharmacy />, path: '/pharmacy', roles: ['SUPER_ADMIN', 'ADMIN', 'PHARMACIST'] },
  { text: 'Billing', icon: <Receipt />, path: '/billing', roles: ['SUPER_ADMIN', 'ADMIN', 'ACCOUNTANT'] },
  { text: 'Gynae (ANC)', icon: <LocalHospital />, path: '/anc/search', roles: ['SUPER_ADMIN', 'ADMIN', 'GYNECOLOGIST', 'NURSE'] },
  { text: 'Gynae (PNC)', icon: <LocalHospital />, path: '/pnc/search', roles: ['SUPER_ADMIN', 'ADMIN', 'GYNECOLOGIST', 'NURSE'] },
  { text: 'Analytics', icon: <Dashboard />, path: '/reports', roles: ['SUPER_ADMIN', 'ADMIN'] },
  { text: 'Admin', icon: <AdminPanelSettings />, path: '/admin', roles: ['SUPER_ADMIN'] },
];

const MainLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const filteredMenu = menuItems.filter(item => item.roles.includes(user?.role));

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar 
        position="fixed" 
        elevation={0}
        sx={{ 
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backdropFilter: 'blur(8px)',
          backgroundColor: 'rgba(255, 255, 255, 0.8)',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <LocalHospital sx={{ mr: 1, color: 'primary.main', fontSize: 32 }} />
            <Typography 
              variant="h6" 
              noWrap 
              component="div" 
              sx={{ 
                fontWeight: 700, 
                background: 'linear-gradient(135deg, #0f4c81 0%, #3b7bb5 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Marvel Hospital
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ textAlign: 'right', display: { xs: 'none', sm: 'block' } }}>
              <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                {user?.name}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                {user?.role}
              </Typography>
            </Box>
            <IconButton 
              size="small"
              sx={{ 
                bgcolor: 'rgba(15, 76, 129, 0.05)',
                color: 'primary.main',
                '&:hover': { bgcolor: 'rgba(15, 76, 129, 0.1)' }
              }} 
              onClick={() => { logout(); navigate('/login'); }}
            >
              <Logout fontSize="small" />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { 
            width: drawerWidth, 
            boxSizing: 'border-box',
            boxShadow: '4px 0 24px rgba(0, 0, 0, 0.02)',
          },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto', mt: 2 }}>
          <List sx={{ px: 1 }}>
            {filteredMenu.map((item) => (
              <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton 
                  selected={location.pathname === item.path}
                  onClick={() => navigate(item.path)}
                >
                  <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Box sx={{ px: 3, py: 2, mt: 'auto' }}>
            <Divider sx={{ mb: 2, opacity: 0.1, bgcolor: 'common.white' }} />
            <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.5)', fontWeight: 500 }}>
              © 2026 Marvel Hospital
            </Typography>
          </Box>
        </Box>
      </Drawer>
      <Box 
        component="main" 
        sx={{ 
          flexGrow: 1, 
          p: { xs: 2, md: 4 }, 
          mt: 8,
          transition: 'all 0.3s ease-in-out',
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;
