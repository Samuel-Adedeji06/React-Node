const express = require('express')
const app = express()
const cors = require("cors")
const mongoose = require("mongoose");
const userModel = require("./models/user.model")

app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(cors());
let MONGO_DB_URI = "mongodb+srv://adedejisam0628:adedeji06@cluster0.r9vo8ks.mongodb.net/note_db?retryWrites=true&w=majority&appName=Cluster0"

mongoose.connect(MONGO_DB_URI)
.then(() => {
    console.log("mongodb has connected")
})
.catch((err) => {
    console.log("an error has occurred", err)
})

app.get("/notes", async (req, res) => {
    const notes = await userModel.find();
    res.json(notes);
})

app.post("/notes", async (req, res) => {
    try {
        let note = new userModel(req.body);
        await note.save();
        res.status.json(note);
    } catch (err) {
        console.log(err);
        res.status(500).json({error: "Failed to save"});
    }
});

app.delete("/notes/:id", async (req, res) => {
    await Note.findByIdAndDelete(req.params.id);
    res.json({ success: true});
})


app.use(
    cors({
        origin: 'http://localhost:5173/',
        methods: ['GET', 'POST', 'DELETE', 'PUT'],
        allowedHeaders: [
            "content-type",
            'Authorization',
            'cache-Control',
            'Expires',
            'Pragma'
        ],
        credentials : true
    })
);
const PORT = 5600
app.listen(PORT, (err)=> {
    if(err){
        console.log('error has occurred')
    } else {
        console.log('server has started successfully')
    }
})