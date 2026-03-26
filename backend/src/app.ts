import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

// Root health check
app.get('/', (req, res) => {
  res.json({ message: 'Marvel Hospital HMS API is running' });
});

// Routes
import authRoutes from './auth/routes';
import usersRoutes from './users/routes';
import patientsRoutes from './patients/routes';
import appointmentsRoutes from './appointments/routes';
import gynaeRoutes from './gynae/routes';
import billingRoutes from './billing/routes';
import labRoutes from './lab/routes';
import pharmacyRoutes from './pharmacy/routes';
import ipdRoutes from './ipd/routes';
import imagingRoutes from './imaging/routes';
import reportsRoutes from './reports/routes';

app.use('/auth', authRoutes);
app.use('/users', usersRoutes);
app.use('/patients', patientsRoutes);
app.use('/appointments', appointmentsRoutes);
app.use('/gynae', gynaeRoutes);
app.use('/billing', billingRoutes);
app.use('/lab', labRoutes);
app.use('/pharmacy', pharmacyRoutes);
app.use('/ipd', ipdRoutes);
app.use('/imaging', imagingRoutes);
app.use('/reports', reportsRoutes);

export default app;
