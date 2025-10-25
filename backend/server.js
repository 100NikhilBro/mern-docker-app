const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const dbConnect = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const app = express();

dotenv.config();

const PORT = process.env.PORT;

app.use(morgan('dev'));


dbConnect();


app.use("/api/tasks", taskRoutes)



app.get("/", (req, res) => {
    res.send(`<h1>Hello from backend </h1>`)
})



app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server started at ${PORT}`);
})