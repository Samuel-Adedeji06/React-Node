const mongoose = require("mongoose");

let userSchema = mongoose.Schema({
    note_title: {type:String, required:true},
    note_details: {type:String, required:true}
})
let userModel = mongoose.model("users_collection", userSchema);


module.exports = userModel;