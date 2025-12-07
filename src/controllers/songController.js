const Song = require("../models/Song");

// GET /songs
const getSongs = async (req, res) => {
  try {
    const songs = await Song.find();
    res.json(songs);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// POST /songs
const createSong = async (req, res) => {
  try {
    const { songName, singer, movie } = req.body;
    if (!songName || !singer || !movie) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const song = await Song.create({ songName, singer, movie });
    res.status(201).json(song);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// PUT /songs/:id
const updateSong = async (req, res) => {
  try {
    const song = await Song.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!song) {
      return res.status(404).json({ message: "Song not found" });
    }
    res.json(song);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// DELETE /songs/:id
const deleteSong = async (req, res) => {
  try {
    const song = await Song.findByIdAndDelete(req.params.id);
    if (!song) {
      return res.status(404).json({ message: "Song not found" });
    }
    res.json({ message: "Song deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { getSongs, createSong, updateSong, deleteSong };
