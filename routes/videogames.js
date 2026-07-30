var express = require('express');
var router = express.Router();
const mongoose = require('mongoose');
const Data = require('../schema/Data');

const dbRoute =
    'mongodb+srv://cowan_db_user:iNyETTWQW5oPyd6X@cluster0.ugiyns0.mongodb.net/?appName=Cluster0';//*

    mongoose.connect(dbRoute, {
  dbName: 'videogames' // Overrides any database specified in the URI string
});//*
let db = mongoose.connection;//*

db.once('open', () => console.log('connected to the database'));//*

// checks if connection with the database is successful
db.on('error', console.error.bind(console, 'MongoDB connection error:'));//*


/* GET home page. */
router.get('/videogames', async (req, res, next) => {
    try {
        const data = await Data.find({});
        console.log(data)
        return res.json({ success: true, info: data });
    } catch (err) {
        return res.status(500).json({ success: false, error: err.message || err });
    }
});




router.post('/videogames/', function (req, res, next) {
    let newYear = req.body.year_of_release;
    let newName = req.body.name;
    let newRating = req.body.rating;
    let newCost = req.body.cost;
    console.log({name:newName, year_of_release: newYear, rating: newRating, cost: newCost});
   
    
    let stuffToAdd = new Data();
    stuffToAdd.year_of_release= newYear;
    stuffToAdd.name = newName;
    stuffToAdd.cost = newCost;
    stuffToAdd.rating = newRating;

    stuffToAdd.save()

})
router.delete('/videogames/', async (req, res, next) => {
    try {
        const {name,year_of_release, rating, cost} = req.body;

        if (!name) {
            return res.status(400).json({ success: false, error: 'Name is required to perform deletion.' });
        }

        const deletedGame = await Data.findOneAndDelete({ name:name, year_of_release: year_of_release,rating:rating, cost:cost});

        if (!deletedaGame) {
            return res.status(404).json({ success: false, error: `No video game entry found matching name: ${name}` });
        }

        return res.json({ success: true, info: deletedGame });
    } catch (err) {
        console.error('DELETE Error:', err);
        return res.status(500).json({ success: false, error: err.message || err });
    }
});

router.put('/videogames/', async (req, res, next) => {
    try {
        const {name,year_of_release, rating, cost} = req.body;

        if (!name) {
            return res.status(400).json({ success: false, error: 'Name is required to perform the update.' });
        }

        const updatedGame = await Data.findOneAndUpdate(
            { name:name }, 
            { 
                year_of_release: year_of_release, 
                rating:rating,
                cost: cost
            }, // Updated fields
            { new: true, runValidators: true } // Options: return modified doc & validate
        );

        if (!updatedGame) {
            return res.status(404).json({ success: false, error: `No video game entry found matching name: ${name}` });
        }

        return res.json({ success: true, info: updatedGame });
    } catch (err) {
        console.error('PUT Error:', err);
        return res.status(500).json({ success: false, error: err.message || err });
    }
});
module.exports = router;