const mongoose = require('mongoose'); // import mongoose

async function connectDB() {
    await mongoose.connect("mongodb+srv://saksham:4XzrzDEVJRdiwgp7@complete-backend.ucqc5p3.mongodb.net/Saksham") 
    // mongoose.connect ak method hai jisse hum apne server ko mongodb se connect karte hai. Isme hum apne mongodb ka url pass karte hai jisme username, password, cluster name aur database name hota hai.
    // mongodb+srv://saksham:4XzrzDEVJRdiwgp7@complete-backend.ucqc5p3.mongodb.net/ yeh connection string hai jisme saksham username hai, 4XzrzDEVJRdiwgp7 password hai, complete-backend cluster name hai aur ucqc5p3.mongodb.net database name hai. and Saksham database name hai jisme hum apne data ko store karenge.

    console.log("Connected to MongoDB");
}

// connectDB function ko call karte hai jisse hum apne server ko mongodb se connect kar sake. Par woh jaha nahi karenge woh krenge apne server.js file me.

module.exports = connectDB; // export the connectDB function to use it in other files