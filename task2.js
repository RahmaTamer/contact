require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");

app.use(express.json());

async function dbConnection() {
    try {
        await mongoose.connect(process.env.URL)
        console.log("connected");

    } catch (error) {
        console.log(error);
    }
}
dbConnection();

const Contact = require("./models/Contact.js");

app.post("/api/Contact", async (req, res) => {
    try {
        const contact = await Contact(req.body);
        res.json({
            success: true,
            msg: "done",
            data: contact

        });
    } catch (error) {
        console.log(error)
    };
});

app.get("/api/Contact", async (req, res) => {
    try {
        const contant = await Contant.find();
        req.json({
            success: true,
            msg: "done",
            data: contant
        });
    } catch (error) {
        console.log(error)
    };
});


const port = process.env.PORT;


app.listen(port, () => {
    console.log(`server is running at port ${port}`);
});