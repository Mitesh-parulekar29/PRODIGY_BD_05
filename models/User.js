
const { DataTypes } = require("sequelize");
const bcrypt = require("bcryptjs");
const { sequelize } = require("../config/database");

const User = sequelize.define(
    "User",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        name: {
            type: DataTypes.STRING(50),
            allowNull: false,
            validate: {
                len: [2, 50]
            }
        },

        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true
            }
        },

        password: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                len: [8, 255]
            }
        },

        phone: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: null
        },

        role: {
            type: DataTypes.ENUM("user", "admin"),
            defaultValue: "user"
        },

        isActive: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        }
    },
    {
        tableName: "users",
        timestamps: true,

        hooks: {
            beforeCreate: async (user) => {
                user.password = await bcrypt.hash(user.password, 12);
            },

            beforeUpdate: async (user) => {
                if (user.changed("password")) {
                    user.password = await bcrypt.hash(user.password, 12);
                }
            }
        }
    }
);

// Compare entered password with hashed password
User.prototype.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = User;
