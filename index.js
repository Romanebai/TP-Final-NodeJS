const express = require('express');
const { connectDB } = require('./database.js');
const app = express();
const router = require('./app/routers/router.js');

require('dotenv').config();

app.use(express.json());
app.use(router);

connectDB();

app.listen(3000, () => { console.log("Server is running on port 3000 http://localhost:3000"); })

