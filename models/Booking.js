
const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const Booking = sequelize.define(
    "Booking",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "users",
                key: "id"
            }
        },

        roomId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "rooms",
                key: "id"
            }
        },

        checkIn: {
            type: DataTypes.DATE,
            allowNull: false
        },

        checkOut: {
            type: DataTypes.DATE,
            allowNull: false
        },

        totalPrice: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            validate: {
                min: 1
            }
        },

        status: {
            type: DataTypes.ENUM(
                "pending",
                "confirmed",
                "cancelled"
            ),
            defaultValue: "pending"
        }
    },
    {
        tableName: "bookings",
        timestamps: true
    }
);

module.exports = Booking;
