
console.log("APP FILE LOADED")
let express = require("express")
let app =  express();
let cookieParser = require("cookie-parser")
let authRouter = require("./Routes/authRouter")
let songRouter = require("./Routes/songRouter")
const cors = require("cors");

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

app.use("/api/auth",authRouter)
app.use("/api/song",songRouter)

console.log("Song Router:", songRouter)




module.exports = app
