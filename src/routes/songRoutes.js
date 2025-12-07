const express = require("express");
const router = express.Router();
const {
  getSongs,
  createSong,
  updateSong,
  deleteSong,
} = require("../controllers/songController");

router.get("/songs", getSongs);
router.post("/songs", createSong);
router.put("/songs/:id", updateSong);
router.delete("/songs/:id", deleteSong);

module.exports = router;
