import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Card, CardContent, Chip, Button, Dialog, DialogTitle, DialogContent, TextField, List, ListItem, ListItemButton, ListItemText, CircularProgress, Divider, Paper } from '@mui/material';
import { Bed, MeetingRoom, PersonAdd, PersonRemove, Search } from '@mui/icons-material';
import api from '../../utils/api';

const IPDManagement: React.FC = () => {
  const [wards, setWards] = useState<any[]>([]);
  const [openAdmit, setOpenAdmit] = useState(false);
  const [selectedBed, setSelectedBed] = useState<any>(null);
  const [patients, setPatients] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingPatients, setLoadingPatients] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<any>(null);

  useEffect(() => {
    fetchWards();
  }, []);

  const fetchWards = async () => {
    try {
      const res = await api.get('/ipd/wards');
      setWards(res.data);
    } catch (err) {
      console.error(err);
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
      // Simple filtering for now, real app should have search endpoint
      const filtered = res.data.filter((p: any) => 
        `${p.firstName} ${p.lastName}`.toLowerCase().includes(query.toLowerCase()) ||
        p.mrn.toLowerCase().includes(query.toLowerCase())
      );
      setPatients(filtered);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingPatients(false);
    }
  };

  const handleAdmit = async () => {
    if (!selectedPatient) return;
    try {
      await api.post('/ipd/admit', { patientId: selectedPatient.id, bedId: selectedBed.id });
      setOpenAdmit(false);
      setSelectedPatient(null);
      setSearchQuery('');
      setPatients([]);
      fetchWards();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDischarge = async (visitId: string, bedId: string) => {
    try {
      await api.post(`/ipd/discharge/${visitId}/${bedId}`);
      fetchWards();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          IPD & Bed Management
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Monitor ward occupancy and manage patient admissions.
        </Typography>
      </Box>
      
      {wards.map((ward) => (
        <Box key={ward.id} sx={{ mb: 6 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Box 
              sx={{ 
                bgcolor: 'primary.main', 
                color: 'white', 
                p: 1, 
                borderRadius: 2, 
                mr: 2,
                display: 'flex'
              }}
            >
              <MeetingRoom fontSize="small" />
            </Box>
            <Box>
              <Typography variant="h6" fontWeight={700}>{ward.name}</Typography>
              <Typography variant="caption" color="text.secondary">{ward.type} Ward</Typography>
            </Box>
          </Box>

          <Grid container spacing={3}>
            {ward.beds.map((bed: any) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={bed.id}>
                <Card 
                  elevation={0}
                  sx={{ 
                    borderRadius: 4,
                    border: '1px solid',
                    borderColor: 'divider',
                    position: 'relative',
                    overflow: 'visible',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: -1,
                      left: -1,
                      bottom: -1,
                      width: 6,
                      borderRadius: '4px 0 0 4px',
                      bgcolor: bed.status === 'AVAILABLE' ? 'secondary.main' : 'error.main',
                    }
                  }}
                >
                  <CardContent sx={{ pt: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                      <Box>
                        <Typography variant="h6" fontWeight={700}>
                          Bed {bed.number}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                          <Bed sx={{ fontSize: 14, mr: 0.5 }} /> Standard Bed
                        </Typography>
                      </Box>
                      <Chip 
                        label={bed.status} 
                        size="small" 
                        sx={{ 
                          fontWeight: 600,
                          fontSize: '0.65rem',
                          bgcolor: bed.status === 'AVAILABLE' ? 'rgba(0, 191, 165, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                          color: bed.status === 'AVAILABLE' ? 'secondary.dark' : 'error.main',
                          border: 'none'
                        }} 
                      />
                    </Box>

                    <Box sx={{ mt: 3 }}>
                      {bed.status === 'AVAILABLE' ? (
                        <Button 
                          startIcon={<PersonAdd />} 
                          fullWidth 
                          variant="contained"
                          color="secondary"
                          size="small"
                          onClick={() => { setSelectedBed(bed); setOpenAdmit(true); }}
                          sx={{ borderRadius: 2, py: 1 }}
                        >
                          Admit Patient
                        </Button>
                      ) : (
                        <Button 
                          startIcon={<PersonRemove />} 
                          fullWidth 
                          variant="outlined" 
                          color="error"
                          size="small"
                          onClick={() => handleDischarge(bed.currentVisitId, bed.id)}
                          sx={{ borderRadius: 2, py: 1 }}
                        >
                          Discharge
                        </Button>
                      )}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      ))}

      <Dialog open={openAdmit} onClose={() => setOpenAdmit(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Admission: Bed {selectedBed?.number}</DialogTitle>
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

          <Divider sx={{ my: 2 }} />
          
          <Button 
            variant="contained" 
            fullWidth 
            disabled={!selectedPatient}
            onClick={handleAdmit}
            sx={{ py: 1.2, borderRadius: 2 }}
          >
            Confirm Admission
          </Button>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default IPDManagement;
