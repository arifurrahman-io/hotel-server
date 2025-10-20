import Stripe from "stripe";
import dotenv from "dotenv";

dotenv.config();

// Initialize Stripe with the secret key from your .env file
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

/**
 * Creates a Stripe Payment Intent.
 * @param {number} amount - The total amount to be charged, in the base currency (e.g., dollars).
 * @returns {Promise<object>} An object containing the clientSecret for the frontend.
 */
export const createPaymentIntent = async (amount) => {
  try {
    // Stripe requires the amount in the smallest currency unit (e.g., cents).
    const amountInCents = Math.round(amount * 100);

    if (amountInCents <= 0) {
      throw new Error("Amount must be greater than 0.");
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountInCents,
      currency: "usd", // You can make this dynamic if you support multiple currencies
      automatic_payment_methods: {
        enabled: true,
      },
    });

    return {
      clientSecret: paymentIntent.client_secret,
    };
  } catch (error) {
    console.error("Error creating Stripe Payment Intent:", error.message);
    throw new Error("Failed to create payment intent.");
  }
};
