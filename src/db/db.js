const mongoose = require("mongoose");

async function connectDB() {
    await mongoose.connect("mongodb+srv://bp:LdlxfP9aFcxL9hfc@backend-practice.fjffigs.mongodb.net/practicedb")
    console.log("connected to practicedb")
}

module.exports = connectDB