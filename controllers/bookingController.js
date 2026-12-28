
const { Op } = require("sequelize");
const { Booking, Room, User } = require("../models/associations");

// CREATE BOOKING
const createBooking = async (req, res) => {
    try {
        const { roomId, checkIn, checkOut } = req.body;

        if (!roomId || !checkIn || !checkOut) {
            return res.status(400).json({
                message: "Please provide roomId, checkIn and checkOut"
            });
        }

        const selectedRoom = await Room.findByPk(roomId);

        if (!selectedRoom) {
            return res.status(404).json({
                message: "Room not found"
            });
        }

        const startDate = new Date(checkIn);
        const endDate = new Date(checkOut);

        if (
            isNaN(startDate.getTime()) ||
            isNaN(endDate.getTime()) ||
            endDate <= startDate
        ) {
            return res.status(400).json({
                message: "Invalid booking dates"
            });
        }

        // Check overlapping bookings
        const existingBooking = await Booking.findOne({
            where: {
                roomId,
                status: {
                    [Op.in]: ["pending", "confirmed"]
                },
                checkIn: {
                    [Op.lt]: endDate
                },
                checkOut: {
                    [Op.gt]: startDate
                }
            }
        });

        if (existingBooking) {
            return res.status(409).json({
                message: "Room is already booked for these dates"
            });
        }

        // Calculate number of nights
        const nights = Math.ceil(
            (endDate - startDate) / (1000 * 60 * 60 * 24)
        );

        const totalPrice = nights * Number(selectedRoom.price);

        const booking = await Booking.create({
            userId: req.user.id,
            roomId,
            checkIn: startDate,
            checkOut: endDate,
            totalPrice
        });

        res.status(201).json({
            message: "Booking created successfully",
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// GET MY BOOKINGS
const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.findAll({
            where: {
                userId: req.user.id
            },
            include: [
                {
                    model: Room,
                    as: "room"
                }
            ],
            order: [["createdAt", "DESC"]]
        });

        res.status(200).json({
            count: bookings.length,
            bookings
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// GET SINGLE BOOKING
const getBooking = async (req, res) => {
    try {
        const booking = await Booking.findByPk(req.params.id, {
            include: [
                {
                    model: Room,
                    as: "room"
                },
                {
                    model: User,
                    as: "user",
                    attributes: ["id", "name", "email"]
                }
            ]
        });

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        if (booking.userId !== req.user.id) {
            return res.status(403).json({
                message: "You cannot view this booking"
            });
        }

        res.status(200).json({ booking });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// CANCEL BOOKING
const cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findByPk(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        if (booking.userId !== req.user.id) {
            return res.status(403).json({
                message: "You cannot cancel this booking"
            });
        }

        if (booking.status === "cancelled") {
            return res.status(400).json({
                message: "Booking is already cancelled"
            });
        }

        booking.status = "cancelled";
        await booking.save();

        res.status(200).json({
            message: "Booking cancelled successfully",
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// ADMIN UPDATE BOOKING STATUS
const updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatus = [
            "pending",
            "confirmed",
            "cancelled"
        ];

        if (!allowedStatus.includes(status)) {
            return res.status(400).json({
                message: "Invalid booking status"
            });
        }

        const booking = await Booking.findByPk(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        booking.status = status;
        await booking.save();

        res.status(200).json({
            message: "Booking status updated successfully",
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    createBooking,
    getMyBookings,
    getBooking,
    cancelBooking,
    updateBookingStatus
};
