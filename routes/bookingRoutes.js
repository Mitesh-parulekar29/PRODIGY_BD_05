const express = require("express");
const router = express.Router();

const { createBooking , getMyBookings, getBooking, cancelBooking, updateBookingStatus } = require("../controllers/bookingController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.post("/",protect,createBooking);
router.get("/my",protect,getMyBookings);


router.put("/:id/status", protect, authorizeRoles("admin"), updateBookingStatus);
router.put("/:id/cancel",protect,cancelBooking);
router.get("/:id",protect,getBooking);

module.exports = router;