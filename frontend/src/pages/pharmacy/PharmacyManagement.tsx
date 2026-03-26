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
  Grid,
  Card,
  CardContent,
  TextField,
  Autocomplete
} from '@mui/material';
import api from '../../utils/api';

const PharmacyManagement: React.FC = () => {
  const [inventory, setInventory] = useState<any[]>([]);
  const [patients, setPatients] = useState<any[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [selectedMedicine, setSelectedMedicine] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [invRes, patRes] = await Promise.all([
        api.get('/pharmacy/inventory'),
        api.get('/patients')
      ]);
      setInventory(invRes.data);
      setPatients(patRes.data);
    } catch (err) {
      console.error('Failed to fetch pharmacy data', err);
    }
  };

  const handleDispense = async () => {
    if (!selectedPatient || !selectedMedicine) return;
    try {
      await api.post('/pharmacy/dispense', {
        patientId: selectedPatient.id,
        medicineId: selectedMedicine.id,
        quantity: quantity
      });
      alert('Medicine dispensed successfully!');
      setSelectedPatient(null);
      setSelectedMedicine(null);
      setQuantity(1);
    } catch (err) {
      console.error('Dispensing failed', err);
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Pharmacy Management</Typography>
      
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 7 }}>
          <TableContainer component={Paper}>
            <Typography variant="h6" sx={{ p: 2, bgcolor: 'primary.main', color: 'white' }}>Current Inventory</Typography>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Medicine Name</TableCell>
                  <TableCell align="right">In Stock</TableCell>
                  <TableCell align="right">Price (₹)</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {inventory.map((item) => (
                  <TableRow key={item.id} hover>
                    <TableCell>{item.name}</TableCell>
                    <TableCell align="right">{item.stock}</TableCell>
                    <TableCell align="right">₹{item.price}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom color="primary">Dispense Medicine</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
                <Autocomplete
                  options={patients}
                  getOptionLabel={(option) => `${option.firstName} ${option.lastName} (${option.mrn})`}
                  value={selectedPatient}
                  onChange={(_, newValue) => setSelectedPatient(newValue)}
                  renderInput={(params) => <TextField {...params} label="Select Patient" fullWidth />}
                />
                
                <Autocomplete
                  options={inventory}
                  getOptionLabel={(option) => option.name}
                  value={selectedMedicine}
                  onChange={(_, newValue) => setSelectedMedicine(newValue)}
                  renderInput={(params) => <TextField {...params} label="Select Medicine" fullWidth />}
                />

                <TextField
                  type="number"
                  label="Quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  fullWidth
                />

                <Button 
                  variant="contained" 
                  color="primary" 
                  fullWidth 
                  size="large"
                  onClick={handleDispense}
                  disabled={!selectedPatient || !selectedMedicine}
                >
                  Dispense & Create Invoice
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default PharmacyManagement;
