import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Button, 
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Autocomplete
} from '@mui/material';
import api from '../../utils/api';

const BillingManagement: React.FC = () => {
  const [invoices, setInvoices] = useState<any[]>([]);
  const [patients, setPatients] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  
  // Form State
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [amount, setAmount] = useState('');
  const [items, setItems] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // For now, let's assume we have a route for all billing or we use the patient one
      const [invRes, patRes] = await Promise.all([
        api.get('/billing/patient/all'), // We'll need a way to get all invoices
        api.get('/patients')
      ]);
      setInvoices(invRes.data);
      setPatients(patRes.data);
    } catch (err) {
      console.error('Failed to fetch billing data', err);
    }
  };

  const handleCreateInvoice = async () => {
    if (!selectedPatient || !amount) return;
    try {
      await api.post('/billing', {
        patientId: selectedPatient.id,
        amount: parseFloat(amount),
        items: items,
        status: 'PENDING'
      });
      setOpen(false);
      resetForm();
      fetchData();
    } catch (err) {
      console.error('Failed to create invoice', err);
    }
  };

  const resetForm = () => {
    setSelectedPatient(null);
    setAmount('');
    setItems('');
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4">Billing & Finance</Typography>
        <Button variant="contained" color="primary" onClick={() => setOpen(true)}>
          Create New Invoice
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ bgcolor: 'primary.dark' }}>
            <TableRow>
              <TableCell sx={{ color: 'white' }}>Invoice ID</TableCell>
              <TableCell sx={{ color: 'white' }}>Patient</TableCell>
              <TableCell sx={{ color: 'white' }}>Items</TableCell>
              <TableCell sx={{ color: 'white' }}>Amount</TableCell>
              <TableCell sx={{ color: 'white' }}>Status</TableCell>
              <TableCell sx={{ color: 'white' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {invoices.map((inv) => (
              <TableRow key={inv.id} hover>
                <TableCell>{inv.id.substring(0, 8)}</TableCell>
                <TableCell>{inv.patient?.firstName} {inv.patient?.lastName}</TableCell>
                <TableCell>{inv.items}</TableCell>
                <TableCell>₹{inv.amount}</TableCell>
                <TableCell>
                  <Chip 
                    label={inv.status} 
                    color={inv.status === 'PAID' ? 'success' : 'warning'} 
                    variant="outlined"
                  />
                </TableCell>
                <TableCell>
                  <Button size="small" variant="text">Print Bill</Button>
                </TableCell>
              </TableRow>
            ))}
            {invoices.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center">No invoices found</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Create manual Invoice</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
          <Autocomplete
            options={patients}
            getOptionLabel={(option) => `${option.firstName} ${option.lastName} (${option.mrn})`}
            value={selectedPatient}
            onChange={(_, newValue) => setSelectedPatient(newValue)}
            renderInput={(params) => <TextField {...params} label="Select Patient" fullWidth />}
          />
          <TextField
            label="Amount (₹)"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            fullWidth
          />
          <TextField
            label="Service Description"
            multiline
            rows={3}
            value={items}
            onChange={(e) => setItems(e.target.value)}
            fullWidth
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleCreateInvoice} variant="contained" color="primary">
            Generate Invoice
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default BillingManagement;
