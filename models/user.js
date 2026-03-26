const mongoose = require("mongoose");

// Connection logic
mongoose.connect("mongodb://127.0.0.1:27017/eventManagement")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minlength: 8 
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("user", userSchema);