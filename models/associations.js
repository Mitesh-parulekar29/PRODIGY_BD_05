
const User = require("./User");
const Room = require("./Room");
const Booking = require("./Booking");

// User and Room relationship
User.hasMany(Room, {
    foreignKey: "ownerId",
    as: "rooms"
});

Room.belongsTo(User, {
    foreignKey: "ownerId",
    as: "owner"
});

// User and Booking relationship
User.hasMany(Booking, {
    foreignKey: "userId",
    as: "bookings"
});

Booking.belongsTo(User, {
    foreignKey: "userId",
    as: "user"
});

// Room and Booking relationship
Room.hasMany(Booking, {
    foreignKey: "roomId",
    as: "bookings"
});

Booking.belongsTo(Room, {
    foreignKey: "roomId",
    as: "room"
});

module.exports = {
    User,
    Room,
    Booking
};
