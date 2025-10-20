import Booking from "../models/Booking.model.js";
import Room from "../models/Room.model.js"; // ** FIX: Missing import added **
import Settings from "../models/Settings.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import PDFDocument from "pdfkit";
import { generateReceiptHtml } from "../utils/receiptTemplate.js";

/**
 * @desc    Create a new booking with robust server-side availability check.
 * @route   POST /api/bookings
 * @access  Private
 */
export const createBooking = asyncHandler(async (req, res) => {
  const {
    room: roomId,
    checkInDate,
    checkOutDate,
    totalPrice,
    paymentInfo,
  } = req.body;
  const user = req.user._id;

  if (!roomId || !checkInDate || !checkOutDate || !totalPrice) {
    res.status(400);
    throw new Error("Missing required booking information");
  }

  // Find the specific room to get its total inventory count
  const roomDetails = await Room.findById(roomId);
  if (!roomDetails) {
    res.status(404);
    throw new Error("Room not found");
  }

  // --- CRITICAL: Simplified & Corrected Server-side Availability Check ---
  // Count all existing bookings that conflict with the requested dates
  const conflictingBookings = await Booking.countDocuments({
    room: roomId,
    status: { $in: ["Confirmed", "Checked-In"] }, // Only count active bookings
    $or: [
      {
        checkInDate: { $lt: checkOutDate },
        checkOutDate: { $gt: checkInDate },
      },
    ],
  });

  // Check if the number of existing bookings is greater than or equal to the available rooms
  if (conflictingBookings >= roomDetails.roomCount) {
    // ** FIX: Use 'roomCount' from the model **
    res.status(400);
    throw new Error(
      "Sorry, no rooms of this type are available for the selected dates."
    );
  }

  const booking = await Booking.create({
    room: roomId,
    user,
    checkInDate,
    checkOutDate,
    totalPrice,
    paymentInfo,
    status: paymentInfo?.status === "succeeded" ? "Confirmed" : "Pending",
  });

  res.status(201).json(booking);
});

/**
 * @desc    Get all bookings for the currently logged-in user.
 * @route   GET /api/bookings/my-bookings
 * @access  Private
 */
export const getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id })
    .populate("room", "name type images")
    .sort({ createdAt: -1 });
  res.json(bookings);
});

/**
 * @desc    Get all bookings in the system (for admins).
 * @route   GET /api/bookings
 * @access  Private/Admin
 */
export const getAllBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({})
    .populate("user", "name email")
    .populate("room", "name type")
    .sort({ createdAt: -1 });
  res.json(bookings);
});

/**
 * @desc    Update the status of a booking (e.g., check-in, check-out).
 * @route   PUT /api/bookings/:id/status
 * @access  Private/Admin
 */
export const updateBookingStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const validStatuses = [
    "Pending",
    "Confirmed",
    "Checked-In",
    "Checked-Out",
    "Cancelled",
  ];

  if (!validStatuses.includes(status)) {
    res.status(400);
    throw new Error("Invalid status value");
  }

  const booking = await Booking.findById(req.params.id);

  if (booking) {
    booking.status = status;
    if (status === "Confirmed" && booking.paymentInfo.method !== "Stripe") {
      booking.paymentInfo.status = "succeeded";
      booking.paymentInfo.method = "Manual";
    }
    const updatedBooking = await booking.save();
    res.json(updatedBooking);
  } else {
    res.status(404);
    throw new Error("Booking not found");
  }
});

/**
 * @desc    Get confirmed bookings for a room to show its availability.
 * @route   GET /api/bookings/room/:roomId
 * @access  Public
 */
export const getBookingsForRoom = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({
    room: req.params.roomId,
    status: { $in: ["Confirmed", "Checked-In"] },
  }).select("checkInDate checkOutDate");
  res.json(bookings);
});

/**
 * @desc    Generate and download a booking receipt as a PDF using pdfkit.
 * @route   GET /api/bookings/:bookingId/receipt
 * @access  Private
 */
export const downloadBookingReceipt = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.bookingId)
    .populate("user")
    .populate("room");

  if (!booking) {
    res.status(404);
    throw new Error("Booking not found");
  }

  if (
    booking.user._id.toString() !== req.user.id &&
    req.user.role !== "admin"
  ) {
    res.status(403);
    throw new Error("Not authorized to access this receipt");
  }

  const settings = await Settings.getSingleton();
  const { user, room, checkInDate, checkOutDate, totalPrice, createdAt, _id } =
    booking;
  const nights = Math.ceil(
    (new Date(checkOutDate) - new Date(checkInDate)) / (1000 * 60 * 60 * 24)
  );

  const doc = new PDFDocument({ margin: 50, size: "A4" });

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `inline; filename=receipt-${_id}.pdf`);
  doc.pipe(res);

  doc
    .fontSize(28)
    .fillColor("#4f46e5")
    .text(settings.hotelName, { align: "center" });
  doc
    .fontSize(16)
    .fillColor("#333")
    .text("Payment Receipt", { align: "center" });
  doc.moveDown(2);
  doc.fontSize(12).text(`Booking ID: ${_id}`);
  doc.text(`Date Issued: ${new Date(createdAt).toLocaleDateString()}`);
  doc.moveDown();
  doc.fontSize(14).font("Helvetica-Bold").text("Billed To:");
  doc.font("Helvetica").text(user.name);
  doc.text(user.email);
  doc.moveDown(2);
  const tableTop = doc.y;
  doc.fontSize(12).font("Helvetica-Bold");
  doc.text("Description", 50, tableTop);
  doc.text("Duration", 300, tableTop);
  doc.text("Amount", 450, tableTop, { width: 100, align: "right" });
  doc
    .moveTo(50, doc.y + 5)
    .lineTo(550, doc.y + 5)
    .stroke();
  doc.moveDown();
  doc.font("Helvetica");
  const itemTop = doc.y;
  doc.text(`${room.name} (${room.type})`, 50, itemTop);
  doc.text(`${nights} night(s)`, 300, itemTop);
  doc.text(`$${totalPrice.toFixed(2)}`, 450, itemTop, {
    width: 100,
    align: "right",
  });
  doc
    .moveTo(50, doc.y + 5)
    .lineTo(550, doc.y + 5)
    .stroke();
  doc.moveDown(2);
  doc.fontSize(14).font("Helvetica-Bold");
  doc.text("Total Paid:", 300, doc.y);
  doc.text(`$${totalPrice.toFixed(2)}`, 450, doc.y, {
    width: 100,
    align: "right",
  });
  doc.moveDown(3);
  doc
    .fontSize(10)
    .fillColor("#888")
    .text("Thank you for choosing our hotel!", { align: "center" });
  doc.end();
});
