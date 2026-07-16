const express = require("express")

const app = express();

app.use(express.json())

const notes = []

app.post("/notes", (req, res) => {

    console.log(req.body)

    notes.push(req.body)

     res.status(201).json({
       message: "Note created successfully",
     });
})

app.get("/notes", (req, res) => {
    
    res.status(200).json({
        notes: notes
    })
})

app.delete("/notes/:id", (req, res) => {

    console.log(req.params.id);

    delete notes [req.params.id]

    res.status(200).json({
        message:"note deleted successfully"
    })

   
})

app.patch("/notes/:id", (req, res) => {
    
// console.log(req.params.id)

notes[req.params.id].title = req.body.title

    res.status(200).json({
        message: "Note updated successfully"
    })
})

module.exports = app