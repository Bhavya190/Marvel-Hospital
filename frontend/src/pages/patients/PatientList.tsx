import React, { useEffect, useState } from 'react';
import { Box, Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, TextField, Dialog, DialogTitle, DialogContent, DialogActions, Grid, MenuItem, CircularProgress } from '@mui/material';
import { Edit, Visibility, Add } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import api from '../../utils/api';
import { Snackbar, Alert } from '@mui/material';

const PatientList: React.FC = () => {
  const navigate = useNavigate();
  const [patients, setPatients] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const res = await api.get('/patients');
      setPatients(res.data);
    } catch (err) {
      console.error('Failed to fetch patients', err);
    } finally {
      setLoading(false);
    }
  };

  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      dob: '',
      gender: 'Other',
      phone: '',
      email: '',
      bloodGroup: '',
      address: '',
    },
    validationSchema: Yup.object({
      firstName: Yup.string().required('Required'),
      lastName: Yup.string().required('Required'),
      dob: Yup.date().required('Required'),
      gender: Yup.string().required('Required'),
      phone: Yup.string().required('Required'),
    }),
    onSubmit: async (values) => {
      try {
        await api.post('/patients', values);
        setSnackbar({ open: true, message: 'Patient registered successfully!', severity: 'success' });
        setOpen(false);
        formik.resetForm();
        fetchPatients();
      } catch (err: any) {
        console.error('Failed to register patient', err);
        setSnackbar({ 
          open: true, 
          message: err.response?.data?.message || 'Failed to register patient. Please check your permissions.', 
          severity: 'error' 
        });
      }
    },
  });

  const filteredPatients = patients.filter(p => 
    `${p.firstName} ${p.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.mrn.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4, alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Patients Registry
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage and view all registered patients.
          </Typography>
        </Box>
        <Button 
          variant="contained" 
          startIcon={<Add />}
          onClick={() => setOpen(true)}
          sx={{ boxShadow: '0 4px 12px rgba(15, 76, 129, 0.2)' }}
        >
          Register Patient
        </Button>
      </Box>

      <Paper 
        elevation={0}
        sx={{ 
          p: 2.5, 
          mb: 4, 
          borderRadius: 4, 
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
        }}
      >
        <TextField 
          fullWidth 
          placeholder="Search by Name or MRN..." 
          variant="outlined" 
          size="small"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'background.default' } }}
        />
      </Paper>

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
              <TableCell sx={{ fontWeight: 600, py: 2 }}>MRN</TableCell>
              <TableCell sx={{ fontWeight: 600, py: 2 }}>Name</TableCell>
              <TableCell sx={{ fontWeight: 600, py: 2 }}>Gender</TableCell>
              <TableCell sx={{ fontWeight: 600, py: 2 }}>Phone</TableCell>
              <TableCell sx={{ fontWeight: 600, py: 2 }} align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 8 }}>
                  <CircularProgress size={32} />
                </TableCell>
              </TableRow>
            ) : filteredPatients.map((patient) => (
              <TableRow 
                key={patient.id}
                sx={{ '&:hover': { bgcolor: 'rgba(0, 0, 0, 0.01)' } }}
              >
                <TableCell sx={{ fontWeight: 600, color: 'primary.main' }}>{patient.mrn}</TableCell>
                <TableCell sx={{ fontWeight: 500 }}>{patient.firstName} {patient.lastName}</TableCell>
                <TableCell>{patient.gender}</TableCell>
                <TableCell>{patient.phone}</TableCell>
                <TableCell align="right">
                  <IconButton 
                    size="small" 
                    onClick={() => navigate(`/anc/${patient.id}`)}
                    sx={{ mr: 1, color: 'primary.main', bgcolor: 'rgba(15, 76, 129, 0.05)' }}
                    title="ANC Workflow"
                  >
                    <Visibility fontSize="small" />
                  </IconButton>
                  <IconButton 
                    size="small" 
                    onClick={() => navigate(`/pnc/${patient.id}`)}
                    sx={{ mr: 1, color: 'secondary.main', bgcolor: 'rgba(0, 191, 165, 0.05)' }}
                    title="PNC Workflow"
                  >
                    <Edit fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {!loading && filteredPatients.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 8 }}>
                  <Typography variant="body2" color="text.secondary">No patients found matching your search.</Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>New Patient Registration</DialogTitle>
        <DialogContent sx={{ pt: 1 }}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={2} sx={{ mt: 0.5 }}>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField fullWidth label="First Name" {...formik.getFieldProps('firstName')} error={formik.touched.firstName && !!formik.errors.firstName} helperText={formik.touched.firstName && formik.errors.firstName} size="small" />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField fullWidth label="Last Name" {...formik.getFieldProps('lastName')} error={formik.touched.lastName && !!formik.errors.lastName} helperText={formik.touched.lastName && formik.errors.lastName} size="small" />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField fullWidth label="Date of Birth" type="date" InputLabelProps={{ shrink: true }} {...formik.getFieldProps('dob')} error={formik.touched.dob && !!formik.errors.dob} helperText={formik.touched.dob && formik.errors.dob} size="small" />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField select fullWidth label="Gender" {...formik.getFieldProps('gender')} size="small">
                  <MenuItem value="Male">Male</MenuItem>
                  <MenuItem value="Female">Female</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </TextField>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField fullWidth label="Phone" {...formik.getFieldProps('phone')} error={formik.touched.phone && !!formik.errors.phone} helperText={formik.touched.phone && formik.errors.phone} size="small" />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField fullWidth label="Email" {...formik.getFieldProps('email')} size="small" />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField fullWidth multiline rows={2} label="Address" {...formik.getFieldProps('address')} size="small" />
              </Grid>
            </Grid>
          </form>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setOpen(false)} color="inherit">Cancel</Button>
          <Button onClick={() => formik.handleSubmit()} variant="contained">Register</Button>
        </DialogActions>
      </Dialog>

      <Snackbar 
        open={snackbar.open} 
        autoHideDuration={6000} 
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default PatientList;
