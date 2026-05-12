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
    // async await isiliye ki humko nahi pta ki humara data server se database pe kab pahunchega. To usko handle karne ka kaam krega
    const data = req.body;  /* {title,description}  */
     // get the data from request body
    await noteModel.create({   // noteModel mein create kar rahe hi hum note
        title:data.title,  // create a new note using the noteModel and pass the title and description from the request body
        description:data.description 
    });
    res.status(201).json({
        message:"Note created successfully"
    })
})

app.get("/notes", async (req,res)=> { // async function to handle the get request to get all notes
   const notes = await noteModel.find(); // find all notes from the database using the noteModel
    // return array []
   res.status(200).json({
        message:"Notes fetched successfully"
    })
})



module.exports = app;  // export the app instance