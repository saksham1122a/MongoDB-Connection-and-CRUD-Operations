const express = require('express');

const noteModel = require("./models/note.model"); // import the noteModel from src/models/note.model.js

const app = express();  // instance of express
app.use(express.json()); // middleware to parse json data from request body
/*
POST /notes - create a new note
GET /notes - get all notes
PATCH /notes/:id - update a note by id
DELETE /notes/:id - delete a note by id

*/

app.post("/notes", async (req,res)=> { // async function to handle the post request to create a new note
    // async await isiliye ki humko nahi pta ki humara data server se database pe kab pahunchega. To hum async await ka use karte hai jisse hum apne code ko asynchronous bana sakte hai. Isse hum apne code ko synchronous ki tarah likh sakte hai jisse humko apne code ko samajhne me asani hoti hai.
    const data = req.body; // get the data from request body
    await noteModel.create({
        title:data.title,  // create a new note using the noteModel and pass the title and description from the request body
        description:data.description 
    });
    res.status(201).json({
        message:"Note created successfully"
    })
})

module.exports = app;  // export the app instance