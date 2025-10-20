import Booking from "../models/Booking.model.js";
import asyncHandler from "../utils/asyncHandler.js";

/**
 * @desc    Generate a summary report for bookings within a date range.
 * @route   GET /api/reports/summary
 * @access  Private/Admin
 */
export const generateReport = asyncHandler(async (req, res) => {
  const { startDate, endDate } = req.query;

  if (!startDate || !endDate) {
    res.status(400);
    throw new Error("Start date and end date are required");
  }

  const start = new Date(startDate);
  const end = new Date(endDate);
  end.setHours(23, 59, 59, 999);

  // Find bookings and populate both the room and user details
  const successfulBookings = await Booking.find({
    createdAt: { $gte: start, $lte: end },
    status: { $in: ["Confirmed", "Checked-In", "Checked-Out"] },
  })
    .populate("room", "name type") // Populates room name and type
    .populate("user", "name"); // ** FIX: Populates user name **

  if (!successfulBookings || successfulBookings.length === 0) {
    res.status(404);
    throw new Error(
      "No successful bookings found for the specified date range."
    );
  }

  // Calculate total revenue
  const totalRevenue = successfulBookings.reduce(
    (acc, booking) => acc + booking.totalPrice,
    0
  );

  // Calculate total number of bookings
  const totalBookings = successfulBookings.length;

  // Calculate occupancy by room type
  const occupancyByRoomType = successfulBookings.reduce((acc, booking) => {
    const type = booking.room ? booking.room.type : "Unknown";
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {});

  res.json({
    reportPeriod: { from: startDate, to: endDate },
    summary: {
      totalRevenue: totalRevenue.toFixed(2),
      totalBookings,
      occupancyByRoomType,
    },
    bookings: successfulBookings, // Now includes the populated user.name
  });
});
