const app = require('./src/app');  // import the app instance from src/app.js
const connectDB = require('./src/db/db');  // import the connectDB function from src/db/db.js

connectDB();  // call the connectDB function to connect to MongoDB

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});