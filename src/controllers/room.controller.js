import Room from "../models/Room.model.js";
import asyncHandler from "../utils/asyncHandler.js";

/**
 * @desc    Create a new room
 * @route   POST /api/rooms
 * @access  Private/Admin
 */
export const createRoom = asyncHandler(async (req, res) => {
  const room = new Room({ ...req.body });
  const createdRoom = await room.save();
  res.status(201).json(createdRoom);
});

/**
 * @desc    Get all rooms
 * @route   GET /api/rooms
 * @access  Public
 */
export const getAllRooms = asyncHandler(async (req, res) => {
  const rooms = await Room.find({});
  res.json(rooms);
});

/**
 * @desc    Get a single room by ID
 * @route   GET /api/rooms/:id
 * @access  Public
 */
export const getRoomById = asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.id);
  if (room) {
    res.json(room);
  } else {
    res.status(404);
    throw new Error("Room not found");
  }
});

/**
 * @desc    Update a room
 * @route   PUT /api/rooms/:id
 * @access  Private/Admin
 */
export const updateRoom = asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.id);

  if (room) {
    Object.assign(room, req.body);
    const updatedRoom = await room.save();
    res.json(updatedRoom);
  } else {
    res.status(404);
    throw new Error("Room not found");
  }
});

/**
 * @desc    Delete a room
 * @route   DELETE /api/rooms/:id
 * @access  Private/Admin
 */
export const deleteRoom = asyncHandler(async (req, res) => {
  const room = await Room.findByIdAndDelete(req.params.id);

  if (room) {
    res.json({ message: "Room removed successfully" });
  } else {
    res.status(404);
    throw new Error("Room not found");
  }
});

/**
 * @desc    Check availability for all rooms based on a date range and guest count.
 * @route   POST /api/rooms/availability
 * @access  Public
 */
export const checkAvailability = asyncHandler(async (req, res) => {
  const { checkIn, checkOut, guests } = req.body;

  if (!checkIn || !checkOut) {
    res.status(400);
    throw new Error("Check-in and check-out dates are required.");
  }

  const guestCount = Number(guests) || 1;

  // 1. Find all rooms that can accommodate the number of guests
  const potentialRooms = await Room.find({
    maxGuests: { $gte: guestCount },
  }).lean();

  // 2. Get all conflicting bookings in one query
  const conflictingBookings = await Booking.find({
    room: { $in: potentialRooms.map((r) => r._id) },
    status: { $in: ["Confirmed", "Checked-In"] },
    // ** FIX: Use the date strings directly in the query **
    $or: [{ checkInDate: { $lt: checkOut }, checkOutDate: { $gt: checkIn } }],
  }).select("room");

  // 3. Create a map of room ID to its number of conflicting bookings
  const bookingCounts = conflictingBookings.reduce((acc, booking) => {
    const roomId = booking.room.toString();
    acc[roomId] = (acc[roomId] || 0) + 1;
    return acc;
  }, {});

  // 4. Calculate available count for each room
  const availableRooms = potentialRooms.map((room) => {
    const conflicts = bookingCounts[room._id.toString()] || 0;
    const availableCount = room.roomCount - conflicts;
    return {
      ...room,
      availableCount: Math.max(0, availableCount),
    };
  });

  res.json(availableRooms);
});
