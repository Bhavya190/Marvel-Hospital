import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Card, CardContent, Divider, Chip, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import { Add, AccessTime, Person } from '@mui/icons-material';
import api from '../../utils/api';

const AppointmentQueue: React.FC = () => {
  const [appointments, setAppointments] = useState<any[]>([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await api.get('/appointments');
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const statusColors: any = {
    BOOKED: 'primary',
    CHECKED_IN: 'warning',
    IN_CONSULTATION: 'error',
    COMPLETED: 'success',
    CANCELLED: 'default',
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4, alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Appointment Queue
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Today's live consultation status.
          </Typography>
        </Box>
        <Button 
          variant="contained" 
          startIcon={<Add />}
          sx={{ boxShadow: '0 4px 12px rgba(15, 76, 129, 0.2)' }}
        >
          New Appointment
        </Button>
      </Box>

      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 8 }}>
          <TableContainer 
            component={Paper} 
            elevation={0}
            sx={{ 
              borderRadius: 4, 
              border: '1px solid',
              borderColor: 'divider',
              overflow: 'hidden'
            }}
          >
            <Table>
              <TableHead sx={{ bgcolor: 'rgba(15, 76, 129, 0.03)' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600, py: 2 }}>Time</TableCell>
                  <TableCell sx={{ fontWeight: 600, py: 2 }}>Patient</TableCell>
                  <TableCell sx={{ fontWeight: 600, py: 2 }}>Doctor</TableCell>
                  <TableCell sx={{ fontWeight: 600, py: 2 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 600, py: 2 }} align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {appointments.map((app) => (
                  <TableRow 
                    key={app.id}
                    sx={{ '&:hover': { bgcolor: 'rgba(0, 0, 0, 0.01)' } }}
                  >
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <AccessTime sx={{ mr: 1, fontSize: 18, color: 'primary.main' }} />
                        <Typography variant="body2" fontWeight={600}>
                          {new Date(app.dateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ fontWeight: 500 }}>{app.patient?.firstName} {app.patient?.lastName}</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Person sx={{ mr: 1, fontSize: 18, color: 'text.secondary' }} />
                        Dr. {app.doctor?.name}
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={app.status.replace('_', ' ')} 
                        color={statusColors[app.status]} 
                        size="small" 
                        sx={{ fontWeight: 600, fontSize: '0.7rem' }}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Button size="small" variant="outlined" sx={{ borderRadius: 2 }}>Check-in</Button>
                    </TableCell>
                  </TableRow>
                ))}
                {appointments.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 8 }}>
                      <Typography variant="body2" color="text.secondary">No appointments for today</Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card 
            elevation={0}
            sx={{ 
              borderRadius: 4, 
              border: '1px solid',
              borderColor: 'divider',
              borderLeft: '6px solid',
              borderLeftColor: 'secondary.main'
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h6" fontWeight={700} gutterBottom>Queue Insights</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Live overview of clinic traffic.
              </Typography>
              <Divider sx={{ mb: 3 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2.5, alignItems: 'center' }}>
                <Typography variant="body2" fontWeight={500}>Total Booked:</Typography>
                <Chip label={appointments.length} size="small" color="primary" sx={{ fontWeight: 700 }} />
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2.5, alignItems: 'center' }}>
                <Typography variant="body2" fontWeight={500}>Waiting:</Typography>
                <Chip label={appointments.filter(a => a.status === 'CHECKED_IN').length} size="small" color="warning" sx={{ fontWeight: 700 }} />
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" fontWeight={500}>In-Consultation:</Typography>
                <Chip label={appointments.filter(a => a.status === 'IN_CONSULTATION').length} size="small" color="error" sx={{ fontWeight: 700 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AppointmentQueue;
