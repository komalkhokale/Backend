require("dotenv").config()
const app = require("./src/app")
const cookieParser = require("cookie-parser")

const connectDB = require("./src/config/db")

connectDB()

app.listen(3000, () => {
    console.log("Server listen on port 3000")
})