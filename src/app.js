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

    //    const notes = await noteModel.findOne({
//         title:"test_title" // find the note with title "Note 1" from the database using the noteModel
//    }); // find all notes from the database using the noteModel
    // return array []

    const notes = await noteModel.find(); // find all notes from the database using the noteModel   
// we can pass condition in find method as well and it will return all the notes which satisfy the condition

    // const notes = await noteModel.find({
    // title:"test_title" // find the note with title "Note 1" from the database using the noteModel   
    // })

   res.status(200).json({
        notes: notes, // return the notes in the response
        message:"Notes fetched successfully"
    })
})

/* find : gauranted return array or array of objects and all the elements present
   
   findOne : return single object with respect to the query and if there are multiple elements present with the same query then it will return the first element only

 */

app.delete("/notes/:id", async (req,res) => {
    const id = req.params.id; // get the id from the request parameters

    await noteModel.findOneAndDelete({
        _id : id // _id isiliye kyunki database mein id ko _id ke naam se store kiya jata hai
    })
    res.status(200).json({
        message:"Note deleted successfully"
    })
})
// ess baar POSTMAN pe id ki jagah pe actual id dalni hogi joh database mein store hai tabhi delete hoga

app.patch("/notes/:id", async (req,res) => {
    const id = req.params.id; // get the id from the request parameters
    const data = req.body; // get the data from the request body

    // this menthod takes two arguments, first on what basis we want to updates the note and second is the data which we want to update
    await noteModel.findOneAndUpdate(
        { _id : id },
        { // find the note with the given id and update it with the new data
        title:data.title, // update the title and description of the note with the new data from the request body
        description:data.description
    })
    res.status(200).json({
        message:"Note updated successfully"
    })
})

module.exports = app;  // export the app instance