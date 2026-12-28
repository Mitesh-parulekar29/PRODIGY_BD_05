const express = require("express")
const router = express.Router();

const {
    createRoom,
    getRooms,
    getRoom,
    updateRoom,
    deleteRoom
} = require("../controllers/roomController");

const { protect } = require("../middleware/authMiddleware")

router.get("/",getRooms);
router.get("/:id",getRoom);

router.post("/",protect,createRoom);
router.put("/:id",protect,updateRoom);
router.delete("/:id",protect,deleteRoom);

module.exports = router;