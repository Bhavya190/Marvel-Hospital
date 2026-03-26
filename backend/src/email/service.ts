import * as nodemailer from 'nodemailer';

export class EmailService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });
  }

  async sendMail(to: string, subject: string, html: string) {
    try {
      await this.transporter.sendMail({
        from: process.env.EMAIL_FROM,
        to,
        subject,
        html,
      });
    } catch (error) {
      console.error('Email failed to send:', error);
    }
  }

  async sendAppointmentConfirmation(patient: any, appointment: any) {
    const html = `
      <h1>Appointment Confirmation</h1>
      <p>Dear ${patient.firstName},</p>
      <p>Your appointment is confirmed for ${new Date(appointment.dateTime).toLocaleString()}.</p>
      <p>Hospital: Marvel Hospital, Rajkot</p>
    `;
    return this.sendMail(patient.email, 'Appointment Confirmed - Marvel Hospital', html);
  }
}

export const emailService = new EmailService();
