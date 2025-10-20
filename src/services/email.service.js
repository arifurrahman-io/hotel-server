import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

// Create a transporter object using SMTP transport
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER, // Your email address
    pass: process.env.EMAIL_PASS, // Your email password or app password
  },
});

/**
 * Sends a booking confirmation email to a user.
 * @param {object} bookingDetails - The details of the booking.
 * @param {object} user - The user who made the booking.
 * @param {object} room - The room that was booked.
 */
export const sendBookingConfirmationEmail = async (
  bookingDetails,
  user,
  room
) => {
  const { checkInDate, checkOutDate, totalPrice } = bookingDetails;
  const { name: userName, email: userEmail } = user;
  const { name: roomName } = room;

  // Format dates for readability
  const formattedCheckIn = new Date(checkInDate).toLocaleDateString();
  const formattedCheckOut = new Date(checkOutDate).toLocaleDateString();

  const mailOptions = {
    from: `"StayEase" <${process.env.EMAIL_USER}>`,
    to: userEmail,
    subject: "Your Booking Confirmation at StayEase!",
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h2>Booking Confirmation</h2>
        <p>Dear ${userName},</p>
        <p>Thank you for booking with StayEase! We're excited to welcome you.</p>
        <p>Here are your booking details:</p>
        <ul>
          <li><strong>Room:</strong> ${roomName}</li>
          <li><strong>Check-in Date:</strong> ${formattedCheckIn}</li>
          <li><strong>Check-out Date:</strong> ${formattedCheckOut}</li>
          <li><strong>Total Price:</strong> $${totalPrice.toFixed(2)}</li>
        </ul>
        <p>We look forward to your stay!</p>
        <p>Best regards,</p>
        <p>The StayEase Team</p>
      </div>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Confirmation email sent: %s", info.messageId);
  } catch (error) {
    console.error("Error sending email:", error);
  }
};
