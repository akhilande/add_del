const express=require("express");
const mongoose = require("mongoose")
const Movie = require("./movie_model");
const movieRouter = express.Router()

movieRouter.post("/add",async(req,res)=>{
    const body = req.body;
    const newMovie = new Movie(body)
    await newMovie.save()
    res.json({msg:"Movie Added"})
})

movieRouter.get("/list",async(req,res)=>{
    const list = await Movie.find()
    res.json(list)
})

movieRouter.put("/update/:id",async(req,res)=>{
    const id = req.params.id;
    const body = req.body;
    await Movie.findByIdAndUpdate(id,body)
    res.json({msg:"Movie Updated "})
})



movieRouter.delete("/delete/:id",async(req,res)=>{
    await Movie.findByIdAndDelete(req.params.id)
    res.json({msg:"Movie Deleted Successfully"})
})

module.exports= movieRouter