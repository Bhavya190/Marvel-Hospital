import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, Grid, Card, CardContent, Divider } from '@mui/material';
import api from '../../utils/api';
import { exportToCSV } from '../../utils/export';

const AnalyticsDashboard: React.FC = () => {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/reports/dashboard-stats');
        setStats(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  if (!stats) return <Typography>Loading Analytics...</Typography>;

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Hospital Analytics
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Real-time performance metrics and revenue reports.
        </Typography>
      </Box>

      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Card 
            elevation={0}
            sx={{ 
              borderRadius: 4, 
              border: '1px solid',
              borderColor: 'divider',
              height: '100%'
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h6" fontWeight={700} gutterBottom>
                Key Performance Indicators
              </Typography>
              <Box sx={{ mt: 3, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body2" color="text.secondary">Total Patients Registered</Typography>
                  <Typography variant="h6" fontWeight={700}>{stats.patientCount}</Typography>
                </Box>
                <Divider />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body2" color="text.secondary">Appointments Today</Typography>
                  <Typography variant="h6" fontWeight={700}>{stats.apptCount}</Typography>
                </Box>
                <Divider />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body2" color="text.secondary">Gross Revenue</Typography>
                  <Typography variant="h6" fontWeight={700} color="secondary.main">₹{stats.revenue}</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid size={{ xs: 12, md: 5 }}>
          <Card 
            elevation={0}
            sx={{ 
              borderRadius: 4, 
              border: '1px solid',
              borderColor: 'divider',
              height: '100%',
              bgcolor: 'rgba(15, 76, 129, 0.02)'
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h6" fontWeight={700} gutterBottom>
                Reports & Actions
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
                Generate official documentation for internal audit.
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Button 
                  variant="contained" 
                  fullWidth
                  onClick={() => window.print()}
                  sx={{ py: 1.5, borderRadius: 2 }}
                >
                  Generate PDF Summary
                </Button>
                <Button 
                  variant="outlined" 
                  fullWidth
                  onClick={() => exportToCSV([stats], 'hospital_stats')}
                  sx={{ py: 1.5, borderRadius: 2 }}
                >
                  Download CSV Data
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AnalyticsDashboard;
