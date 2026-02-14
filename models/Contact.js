const mongoose = require("mongoose");
const { type } = require("node:os");

const contactSchema = new mongoose.Schema({

fullName:{
    type: String,
    require: true
},
phones:[String],
socialMedia:{
facebook: String,
linkedIn:String

}

});

const contact = mongoose.model("Contact",contactSchema)
module.exports=contact;