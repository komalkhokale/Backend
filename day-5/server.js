const app = require("./src/app")
const mongoose = require("mongoose")

function connectToDb(){
    mongoose.connect(
      "mongodb+srv://kkhokale15_db_user:CedQ7UsJ3S9FmMf0@cluster0.jbuqidd.mongodb.net/day-5",
    ).then(() => {
        console.log("DB Connected")
    })
}

connectToDb()

app.listen(3000, () =>{
    console.log("Server listen on port 3000")
})