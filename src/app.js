const express = require('express')
const noteModel = require('./models/note.model')

const app = express()
app.use(express.json())

// post 
app.post("/notes",async (req,res)=>{
    const data = req.body;
    await noteModel.create({
        title: data.title,
        description: data.description
    })
    res.status(201).json({
        message: "note created Successfully."
    })
})

//get 
app.get("/notes",async (req,res)=>{
    const notes = await noteModel.find();
    // const notes = await noteModel.findOne({
    //     title: "noman"
    // });
    res.status(200).json({
        message: "note fetched successfully.",
        notes: notes,
    })
})

//delete
app.delete('/notes/:id', async (req,res)=>{
    const id = req.params.id;
    await noteModel.findByIdAndDelete({
        _id: id
    })
    res.status(200).json({
        message: "note deleted successfully."
    })
})

//patch
app.patch('/notes/:id', async (req,res)=>{
    const id = req.params.id;
    const title = req.body.title
    const description = req.body.description
    await noteModel.findByIdAndUpdate({
        _id: id
    },{
        title: title,
        description: description
    })
    res.status(200).json({
        message: "note updated successfully."
    })
})




module.exports = app;


//mongodb username and password
// bp
// LdlxfP9aFcxL9hfc