import React, { useState, useEffect } from 'react';
import { Box, Typography, Paper, Grid, Button, Dialog, DialogTitle, DialogContent, TextField, MenuItem, Chip, List, ListItem, ListItemButton, ListItemText, CircularProgress, Divider } from '@mui/material';
import { CalendarMonth, Search } from '@mui/icons-material';
import api from '../../utils/api';
import { useAuth } from '../../context/AuthContext';

const AppointmentCalendar: React.FC = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [newAppt, setNewAppt] = useState({ doctorId: '', date: '', slot: 'Morning' });
  const [patients, setPatients] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingPatients, setLoadingPatients] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<any>(null);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await api.get('/appointments');
      setAppointments(res.data);
    } catch (err) {
      console.error('Failed to fetch appointments', err);
    }
  };

  const searchPatients = async (query: string) => {
    setSearchQuery(query);
    if (query.length < 2) {
      setPatients([]);
      return;
    }
    setLoadingPatients(true);
    try {
      const res = await api.get('/patients');
      const filtered = res.data.filter((p: any) => 
        `${p.firstName} ${p.lastName}`.toLowerCase().includes(query.toLowerCase()) ||
        p.mrn.toLowerCase().includes(query.toLowerCase())
      );
      setPatients(filtered);
    } catch (err) {
      console.error('Search failed', err);
    } finally {
      setLoadingPatients(false);
    }
  };

  const handleCreate = async () => {
    if (!selectedPatient || !newAppt.date) return;
    try {
      // Create a dateTime from date and slot
      // Slot times: Morning (10:00), Afternoon (14:00), Evening (18:00)
      const timeMap: any = { Morning: '10:00', Afternoon: '14:00', Evening: '18:00' };
      const dateTime = new Date(`${newAppt.date}T${timeMap[newAppt.slot]}:00`).toISOString();
      
      await api.post('/appointments', { 
        patientId: selectedPatient.id,
        doctorId: user?.id, 
        dateTime,
        type: 'CONSULTATION',
        slot: newAppt.slot,
      });
      setOpen(false);
      setSelectedPatient(null);
      setSearchQuery('');
      setPatients([]);
      fetchAppointments();
    } catch (err) {
      console.error('Booking failed', err);
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4, alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Appointment Calendar
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage patient visits and scheduling.
          </Typography>
        </Box>
        <Button 
          variant="contained" 
          onClick={() => setOpen(true)}
          sx={{ boxShadow: '0 4px 12px rgba(15, 76, 129, 0.2)' }}
        >
          New Appointment
        </Button>
      </Box>

      <Grid container spacing={3}>
        {appointments.map((appt) => (
          <Grid size={{ xs: 12 }} key={appt.id}>
            <Paper 
              elevation={0}
              sx={{ 
                p: 2.5, 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                borderRadius: 4,
                border: '1px solid',
                borderColor: 'divider',
                transition: 'transform 0.2s',
                '&:hover': { 
                  bgcolor: 'rgba(0, 0, 0, 0.01)',
                  transform: 'translateX(4px)'
                }
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box 
                  sx={{ 
                    bgcolor: 'rgba(15, 76, 129, 0.05)', 
                    color: 'primary.main',
                    p: 1.5,
                    borderRadius: 3,
                    display: 'flex'
                  }}
                >
                  <CalendarMonth />
                </Box>
                <Box>
                  <Typography variant="subtitle1" fontWeight={700}>
                    {appt.patient?.firstName} {appt.patient?.lastName}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                    <Typography variant="body2" color="primary.main" fontWeight={600}>
                      {new Date(appt.date).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                    </Typography>
                    <Divider orientation="vertical" flexItem sx={{ height: 12, my: 'auto' }} />
                    <Chip 
                      label={appt.slot} 
                      size="small" 
                      sx={{ fontSize: '0.65rem', fontWeight: 600, height: 20, bgcolor: 'rgba(0, 191, 165, 0.1)', color: 'secondary.dark' }} 
                    />
                  </Box>
                </Box>
              </Box>
              <Box sx={{ textAlign: 'right' }}>
                <Chip 
                  label={appt.status} 
                  size="small" 
                  color={appt.status === 'CONFIRMED' ? 'success' : 'warning'}
                  variant="outlined"
                  sx={{ mb: 1, fontWeight: 600, px: 1 }}
                />
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                    ID: {appt.patient?.mrn || 'N/A'}
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
        ))}
        {appointments.length === 0 && (
          <Grid size={{ xs: 12 }}>
            <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 4, border: '1px dotted grey' }}>
              <Typography color="text.secondary">No appointments scheduled.</Typography>
            </Paper>
          </Grid>
        )}
      </Grid>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Book Appointment</DialogTitle>
        <DialogContent sx={{ pt: 1 }}>
          <TextField 
            fullWidth 
            size="small"
            placeholder="Search Patient Name or MRN..." 
            value={searchQuery}
            onChange={(e) => searchPatients(e.target.value)}
            InputProps={{ startAdornment: <Search sx={{ color: 'text.secondary', mr: 1, fontSize: 20 }} /> }}
            sx={{ mb: 2 }}
          />

          {selectedPatient ? (
            <Paper variant="outlined" sx={{ p: 2, mb: 2, bgcolor: 'rgba(15, 76, 129, 0.05)', borderColor: 'primary.main' }}>
              <Typography variant="subtitle2" fontWeight={700}>{selectedPatient.firstName} {selectedPatient.lastName}</Typography>
              <Typography variant="caption" color="text.secondary">MRN: {selectedPatient.mrn}</Typography>
              <Button size="small" onClick={() => setSelectedPatient(null)} sx={{ ml: 2 }}>Change</Button>
            </Paper>
          ) : (
            <Box sx={{ maxHeight: 200, overflow: 'auto', border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
              {loadingPatients ? (
                <Box sx={{ p: 2, textAlign: 'center' }}><CircularProgress size={24} /></Box>
              ) : patients.length > 0 ? (
                <List dense>
                  {patients.map((p) => (
                    <ListItem key={p.id} disablePadding>
                      <ListItemButton onClick={() => setSelectedPatient(p)}>
                        <ListItemText primary={`${p.firstName} ${p.lastName}`} secondary={`MRN: ${p.mrn}`} />
                      </ListItemButton>
                    </ListItem>
                  ))}
                </List>
              ) : searchQuery.length >= 2 ? (
                <Box sx={{ p: 2, textAlign: 'center' }}><Typography variant="body2" color="text.secondary">No patients found</Typography></Box>
              ) : (
                <Box sx={{ p: 2, textAlign: 'center' }}><Typography variant="body2" color="text.secondary">Type at least 2 chars to search</Typography></Box>
              )}
            </Box>
          )}

          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid size={{ xs: 12 }}>
              <TextField 
                label="Date" 
                type="date" 
                fullWidth 
                size="small"
                InputLabelProps={{ shrink: true }}
                value={newAppt.date} 
                onChange={(e) => setNewAppt({...newAppt, date: e.target.value})} 
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField 
                select 
                label="Slot" 
                fullWidth
                size="small"
                value={newAppt.slot} 
                onChange={(e) => setNewAppt({...newAppt, slot: e.target.value})}
              >
                <MenuItem value="Morning">Morning</MenuItem>
                <MenuItem value="Afternoon">Afternoon</MenuItem>
                <MenuItem value="Evening">Evening</MenuItem>
              </TextField>
            </Grid>
          </Grid>
          
          <Button 
            variant="contained" 
            fullWidth 
            disabled={!selectedPatient || !newAppt.date}
            onClick={handleCreate}
            sx={{ mt: 3, py: 1.2, borderRadius: 2 }}
          >
            Confirm Booking
          </Button>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default AppointmentCalendar;
