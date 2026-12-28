const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

router.get("/profile", protect, (req,res) =>
{
    res.status(200).json(
        {
            message:"You acessed a protected route..!!",
            user : req.user
        }
    );

});

module.exports = router;