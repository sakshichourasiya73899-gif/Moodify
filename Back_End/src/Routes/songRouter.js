console.log("Upload route registered")
const express = require("express")
const songRouter = express.Router()
const songController = require("../controllers/songController")
const upload = require("../middleware/songMiddleware")




songRouter.post("/upload",upload.single("song"),songController.uploadSong)
songRouter.get("/getSong",songController.getSong)


module.exports = songRouter