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
  TextField 
} from '@mui/material';
import api from '../../utils/api';

const LabManagement: React.FC = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [result, setResult] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      // In this version, we fetch all orders
      const res = await api.get('/lab/patient/all'); // We'll need to handle the backend route for all
      setOrders(res.data);
    } catch (err) {
      console.error('Failed to fetch lab orders', err);
    }
  };

  const handleOpenReport = (order: any) => {
    setSelectedOrder(order);
    setResult(order.result || '');
    setOpen(true);
  };

  const handleSaveResult = async () => {
    try {
      await api.patch(`/lab/${selectedOrder.id}/result`, { result });
      setOpen(false);
      fetchOrders();
    } catch (err) {
      console.error('Failed to update result', err);
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Laboratory Management</Typography>
      
      <TableContainer component={Paper} sx={{ mt: 3 }}>
        <Table>
          <TableHead sx={{ bgcolor: 'secondary.main' }}>
            <TableRow>
              <TableCell sx={{ color: 'white' }}>Order ID</TableCell>
              <TableCell sx={{ color: 'white' }}>Patient</TableCell>
              <TableCell sx={{ color: 'white' }}>Test Name</TableCell>
              <TableCell sx={{ color: 'white' }}>Status</TableCell>
              <TableCell sx={{ color: 'white' }}>Ordered At</TableCell>
              <TableCell sx={{ color: 'white' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id} hover>
                <TableCell>{order.id.substring(0, 8)}</TableCell>
                <TableCell>{order.patientId}</TableCell>
                <TableCell>{order.testName}</TableCell>
                <TableCell>
                  <Chip 
                    label={order.status} 
                    color={order.status === 'RESULT_READY' ? 'success' : 'primary'} 
                    size="small" 
                  />
                </TableCell>
                <TableCell>{new Date(order.orderedAt).toLocaleString()}</TableCell>
                <TableCell>
                  <Button 
                    variant="outlined" 
                    size="small" 
                    onClick={() => handleOpenReport(order)}
                  >
                    {order.status === 'RESULT_READY' ? 'Edit Result' : 'Enter Result'}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {orders.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center">No lab orders found</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Enter Lab Results - {selectedOrder?.testName}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Test Result / Findings"
            fullWidth
            multiline
            rows={4}
            value={result}
            onChange={(e) => setResult(e.target.value)}
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSaveResult} variant="contained" color="primary">
            Submit Result
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default LabManagement;
