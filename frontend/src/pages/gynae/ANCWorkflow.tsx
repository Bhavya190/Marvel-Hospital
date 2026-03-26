import React, { useEffect, useState } from 'react';
import { Box, Typography, Card, CardContent, TextField, Button, Grid, CircularProgress } from '@mui/material';
import { useFormik } from 'formik';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../utils/api';

const ANCWorkflow: React.FC = () => {
  const { patientId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  const formik = useFormik({
    initialValues: {
      lastMenstrualPeriod: '',
      expectedDeliveryDate: '',
      gravida: 0,
      para: 0,
      abortions: 0,
      livingChildren: 0,
      // Note: The backend model GynaeProfile only has these fields.
      // Vitals can be stored in obstetricNotes or we'd need a separate model.
      // For now, let's map what we have and put others in notes if needed.
      obstetricNotes: '',
    },
    onSubmit: async (values) => {
      try {
        await api.post(`/gynae/profile/${patientId}`, values);
        alert('ANC Record Saved Successfully');
        navigate('/patients');
      } catch (err) {
        console.error('Failed to save ANC record', err);
      }
    },
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get(`/gynae/profile/${patientId}`);
        if (res.data) {
          formik.setValues({
            lastMenstrualPeriod: res.data.lastMenstrualPeriod?.split('T')[0] || '',
            expectedDeliveryDate: res.data.expectedDeliveryDate?.split('T')[0] || '',
            gravida: res.data.gravida || 0,
            para: res.data.para || 0,
            abortions: res.data.abortions || 0,
            livingChildren: res.data.livingChildren || 0,
            obstetricNotes: res.data.obstetricNotes || '',
          });
        }
      } catch (err) {
        console.error('Failed to fetch gynae profile', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [patientId]);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}><CircularProgress /></Box>;

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" fontWeight={700} gutterBottom>
          ANC Check-up (Antenatal Care)
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Document routine pregnancy check-ups and obstetric history.
        </Typography>
      </Box>
      
      <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card 
              elevation={0}
              sx={{ 
                borderRadius: 4, 
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={700} gutterBottom sx={{ mb: 3 }}>
                  Obstetric History
                </Typography>
                <Grid container spacing={2.5}>
                  <Grid size={{ xs: 6 }}><TextField fullWidth label="LMP" type="date" InputLabelProps={{ shrink: true }} {...formik.getFieldProps('lastMenstrualPeriod')} size="small" /></Grid>
                  <Grid size={{ xs: 6 }}><TextField fullWidth label="EDD" type="date" InputLabelProps={{ shrink: true }} {...formik.getFieldProps('expectedDeliveryDate')} size="small" /></Grid>
                  <Grid size={{ xs: 3 }}><TextField fullWidth label="G" type="number" {...formik.getFieldProps('gravida')} size="small" /></Grid>
                  <Grid size={{ xs: 3 }}><TextField fullWidth label="P" type="number" {...formik.getFieldProps('para')} size="small" /></Grid>
                  <Grid size={{ xs: 3 }}><TextField fullWidth label="A" type="number" {...formik.getFieldProps('abortions')} size="small" /></Grid>
                  <Grid size={{ xs: 3 }}><TextField fullWidth label="L" type="number" {...formik.getFieldProps('livingChildren')} size="small" /></Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid size={{ xs: 12, md: 6 }}>
            <Card 
              elevation={0}
              sx={{ 
                borderRadius: 4, 
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={700} gutterBottom sx={{ mb: 3 }}>
                  Examination Notes
                </Typography>
                <Grid container spacing={2.5}>
                  <Grid size={{ xs: 12 }}>
                    <TextField 
                      fullWidth 
                      multiline 
                      rows={4} 
                      label="Clinical Notes / Vitals" 
                      {...formik.getFieldProps('obstetricNotes')} 
                      placeholder="Enter weight, BP, fetal heart rate and other observations..."
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid size={{ xs: 12 }}>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
              <Button 
                type="submit" 
                variant="contained" 
                size="large"
                sx={{ 
                  borderRadius: 2, 
                  px: 4, 
                  py: 1.5,
                  boxShadow: '0 4px 12px rgba(15, 76, 129, 0.2)'
                }}
              >
                Save ANC Record
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
};

export default ANCWorkflow;
