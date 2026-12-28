
const { Room, User } = require("../models/associations");

// CREATE ROOM
const createRoom = async (req, res) => {
    try {
        const { name, location, description, price, capacity } = req.body;

        const room = await Room.create({
            name,
            location,
            description,
            price,
            capacity,
            ownerId: req.user.id
        });

        res.status(201).json({
            message: "Room created successfully",
            room
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// GET ALL ROOMS + SEARCH + FILTER
const getRooms = async (req, res) => {
    try {
        const { location, minPrice, maxPrice, capacity } = req.query;

        const { Op } = require("sequelize");

        const where = {};

        if (location) {
            where.location = {
                [Op.like]: `%${location}%`
            };
        }

        if (minPrice !== undefined || maxPrice !== undefined) {
            where.price = {};

            if (minPrice !== undefined) {
                where.price[Op.gte] = Number(minPrice);
            }

            if (maxPrice !== undefined) {
                where.price[Op.lte] = Number(maxPrice);
            }
        }

        if (capacity !== undefined) {
            where.capacity = Number(capacity);
        }

        const rooms = await Room.findAll({
            where,
            include: [{
                model: User,
                as: "owner",
                attributes: ["id", "name", "email"]
            }]
        });

        res.status(200).json({
            count: rooms.length,
            rooms
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// GET SINGLE ROOM
const getRoom = async (req, res) => {
    try {
        const room = await Room.findByPk(req.params.id, {
            include: [{
                model: User,
                as: "owner",
                attributes: ["id", "name", "email"]
            }]
        });

        if (!room) {
            return res.status(404).json({
                message: "Room not found"
            });
        }

        res.status(200).json({ room });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// UPDATE ROOM
const updateRoom = async (req, res) => {
    try {
        const room = await Room.findByPk(req.params.id);

        if (!room) {
            return res.status(404).json({
                message: "Room not found"
            });
        }

        if (room.ownerId !== req.user.id) {
            return res.status(403).json({
                message: "You cannot update this room"
            });
        }

        const allowedFields = [
            "name",
            "location",
            "description",
            "price",
            "capacity"
        ];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                room[field] = req.body[field];
            }
        });

        await room.save();

        res.status(200).json({
            message: "Room updated successfully",
            room
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// DELETE ROOM
const deleteRoom = async (req, res) => {
    try {
        const room = await Room.findByPk(req.params.id);

        if (!room) {
            return res.status(404).json({
                message: "Room not found"
            });
        }

        if (room.ownerId !== req.user.id) {
            return res.status(403).json({
                message: "You cannot delete this room"
            });
        }

        await room.destroy();

        res.status(200).json({
            message: "Room deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


module.exports = {
    createRoom,
    getRooms,
    getRoom,
    updateRoom,
    deleteRoom
};
