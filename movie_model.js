const mongoose = require("mongoose")

const movieSchema = mongoose.Schema({
    title:{type:String},
    hero:{type:String},
    director:{type:String},
    year:{type:Number}
})

const Movie = mongoose.model("movie",movieSchema)

module.exports=Movie