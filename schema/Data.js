const mongoose = require("mongoose");
const Schema = mongoose.Schema;


const DataSchema = new Schema(

{
    name:String,
    year_of_release:Number,
    rating:String,
    cost:Number
}


);


module.exports = mongoose.model("Data", DataSchema);