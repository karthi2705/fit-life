const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();

/* ======================
   MIDDLEWARE
====================== */
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

/* ======================
   MONGODB CONNECT
====================== */
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

/* ======================
   USER SCHEMA
====================== */
const userSchema = new mongoose.Schema({
    weight: String,
    height: String,
    bmi: String,
    water: Number,
    calories: String,
    date: {
        type: Date,
        default: Date.now
    }
});

const User = mongoose.model("User", userSchema);

/* ======================
   SAVE HEALTH DATA API
====================== */
app.post("/save", async (req, res) => {
    try {

        const { weight, height, bmi, water, calories } = req.body;

        const newUserData = new User({
            weight,
            height,
            bmi,
            water,
            calories
        });

        await newUserData.save();

        res.json({
            message: "Data saved successfully!"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error saving data"
        });
    }
});

/* ======================
   GET ALL DATA (ADMIN)
====================== */
app.get("/data", async (req, res) => {
    const data = await User.find();
    res.json(data);
});

/* ======================
   START SERVER
====================== */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});