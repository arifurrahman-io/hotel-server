import asyncHandler from "../utils/asyncHandler.js";
import { createPaymentIntent as createStripePaymentIntent } from "../services/payment.service.js";

/**
 * @desc    Create a stripe payment intent
 * @route   POST /api/payments/create-intent
 * @access  Private
 */
// Ensure 'export' is here and the name is 'createPaymentIntent'
export const createPaymentIntent = asyncHandler(async (req, res) => {
  const { amount } = req.body;

  if (!amount || amount <= 0) {
    res.status(400);
    throw new Error("A valid amount is required to create a payment intent.");
  }

  // This calls the function from your payment.service.js
  const paymentIntent = await createStripePaymentIntent(amount);

  res.status(200).json(paymentIntent);
});
