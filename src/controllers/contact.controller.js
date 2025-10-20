import asyncHandler from "../utils/asyncHandler.js";

/**
 * @desc    Submit a message from the contact form
 * @route   POST /api/contact
 * @access  Public
 */
export const submitContactForm = asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    res.status(400);
    throw new Error("Please fill in all fields.");
  }

  // In a real application, you would send an email here using a service
  // like Nodemailer. For now, we'll just log it to the console.
  console.log("--- New Contact Form Submission ---");
  console.log(`Name: ${name}`);
  console.log(`Email: ${email}`);
  console.log(`Message: ${message}`);
  console.log("---------------------------------");

  res.status(200).json({
    message:
      "Your message has been sent successfully! We will get back to you shortly.",
  });
});
