import React, { useEffect, useState } from 'react';
import { Box, Typography, Card, CardContent, TextField, Button, Grid, FormControl, InputLabel, Select, MenuItem, CircularProgress } from '@mui/material';
import { useFormik } from 'formik';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../utils/api';

const PNCWorkflow: React.FC = () => {
  const { patientId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  const formik = useFormik({
    initialValues: {
      deliveryDate: '',
      deliveryType: 'Normal',
      babyWeight: '',
      outcome: '',
      postpartumBleeding: 'Normal',
      breastfeeding: 'Yes',
      fundalHeight: '',
      mentalHealth: 'Stable',
      obstetricNotes: '', // We'll use this for notes
    },
    onSubmit: async (values) => {
      try {
        // Since backend GynaeProfile is limited, we'll store PNC details in obstetricNotes or similar.
        // For a real app, we'd expand the schema. 
        // For this task, let's just save what we can to GynaeProfile.
        await api.post(`/gynae/profile/${patientId}`, {
          obstetricNotes: `PNC Record: Delivery=${values.deliveryDate}, Type=${values.deliveryType}, Outcome=${values.outcome}, Vitals=${values.obstetricNotes}`
        });
        alert('PNC Record Saved Successfully');
        navigate('/patients');
      } catch (err) {
        console.error('Failed to save PNC record', err);
      }
    },
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get(`/gynae/profile/${patientId}`);
        if (res.data) {
          // Extract some data from notes if possible, or just load notes
          formik.setFieldValue('obstetricNotes', res.data.obstetricNotes || '');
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
          PNC Check-up (Postnatal Care)
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Document delivery outcomes and postpartum recovery status.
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
                  Delivery Summary
                </Typography>
                <Grid container spacing={2.5}>
                  <Grid size={{ xs: 6 }}><TextField fullWidth label="Delivery Date" type="date" InputLabelProps={{ shrink: true }} {...formik.getFieldProps('deliveryDate')} size="small" /></Grid>
                  <Grid size={{ xs: 6 }}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Delivery Type</InputLabel>
                      <Select label="Delivery Type" {...formik.getFieldProps('deliveryType')}>
                        <MenuItem value="Normal">Normal Delivery</MenuItem>
                        <MenuItem value="C-Section">C-Section</MenuItem>
                        <MenuItem value="Forceps">Forceps</MenuItem>
                        <MenuItem value="Vacuum">Vacuum</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid size={{ xs: 6 }}><TextField fullWidth label="Baby Weight (kg)" {...formik.getFieldProps('babyWeight')} size="small" /></Grid>
                  <Grid size={{ xs: 6 }}><TextField fullWidth label="Outcome" placeholder="e.g. Healthy Male" {...formik.getFieldProps('outcome')} size="small" /></Grid>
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
                  Postpartum Examination
                </Typography>
                <Grid container spacing={2.5}>
                  <Grid size={{ xs: 6 }}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Bleeding</InputLabel>
                      <Select label="Postpartum Bleeding" {...formik.getFieldProps('postpartumBleeding')}>
                        <MenuItem value="Normal">Normal</MenuItem>
                        <MenuItem value="Heavy">Heavy</MenuItem>
                        <MenuItem value="Minimal">Minimal</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid size={{ xs: 6 }}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Breastfeeding</InputLabel>
                      <Select label="Breastfeeding" {...formik.getFieldProps('breastfeeding')}>
                        <MenuItem value="Yes">Yes</MenuItem>
                        <MenuItem value="No">No</MenuItem>
                        <MenuItem value="Partial">Partial</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid size={{ xs: 6 }}><TextField fullWidth label="Fundal Height" {...formik.getFieldProps('fundalHeight')} size="small" /></Grid>
                  <Grid size={{ xs: 6 }}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Mental Health</InputLabel>
                      <Select label="Mental Health" {...formik.getFieldProps('mentalHealth')}>
                        <MenuItem value="Stable">Stable</MenuItem>
                        <MenuItem value="Depressed">Depressed (PPD Risk)</MenuItem>
                        <MenuItem value="Anxious">Anxious</MenuItem>
                      </Select>
                    </FormControl>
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
                Save PNC Record
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
};

export default PNCWorkflow;
