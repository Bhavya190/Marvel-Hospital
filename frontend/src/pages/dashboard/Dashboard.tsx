import React, { useEffect, useState } from 'react';
import { Grid, Paper, Typography, Box, CircularProgress } from '@mui/material';
import { People, CalendarMonth, LocalHospital, Receipt } from '@mui/icons-material';
import api from '../../utils/api';

const StatCard = ({ title, value, icon, color, loading }: any) => (
  <Paper 
    elevation={0}
    sx={{ 
      p: 3, 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between',
      borderRadius: 4,
      border: '1px solid',
      borderColor: 'divider',
      transition: 'transform 0.2s, box-shadow 0.2s',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0 12px 24px -10px rgba(0,0,0,0.1)',
      }
    }}
  >
    <Box>
      <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500, mb: 0.5 }}>
        {title}
      </Typography>
      {loading ? (
        <CircularProgress size={20} thickness={5} sx={{ color }} />
      ) : (
        <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary' }}>
          {value}
        </Typography>
      )}
    </Box>
    <Box 
      sx={{ 
        bgcolor: `${color}15`, 
        color: color,
        p: 1.5,
        borderRadius: 3,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {React.cloneElement(icon, { sx: { fontSize: 32 } })}
    </Box>
  </Paper>
);

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/reports/dashboard-stats');
        setStats(res.data);
      } catch (err) {
        console.error('Failed to fetch dashboard stats', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Hospital Overview
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome back. Here's what's happening at Marvel Hospital today.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard 
            title="Total Patients" 
            value={stats?.patientCount || 0} 
            icon={<People />} 
            color="#0f4c81" 
            loading={loading}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard 
            title="Appointments Today" 
            value={stats?.apptCount || 0} 
            icon={<CalendarMonth />} 
            color="#00bfa5" 
            loading={loading}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard 
            title="Active IPD" 
            value={stats?.ipdCount || 0} 
            icon={<LocalHospital />} 
            color="#f59e0b" 
            loading={loading}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard 
            title="Revenue Today" 
            value={`₹${stats?.revenue?.toLocaleString() || 0}`} 
            icon={<Receipt />} 
            color="#ef4444" 
            loading={loading}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
