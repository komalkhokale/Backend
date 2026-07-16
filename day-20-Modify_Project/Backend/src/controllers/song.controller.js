const songModel = require("../model/song.model");
const id3 = require("node-id3")

async function uploadSongController(req, res) {


  // console.log(req.file);

  const tags = id3.read(req.file.buffer)
  console.log(tags)
}

module.exports = { uploadSongController };
