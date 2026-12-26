const express = require('express');
const route = require('./route/route');
const cors = require('cors');
const app = express()
const port = 3000
const connectDB = require('./db/dbconf');
connectDB()

app.use(express.json())

const corsOptions = {
  origin: 'http://localhost:5173',
  credentials: true // if using cookies/sessions
};

app.use(cors(corsOptions));
app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.use("/api",route);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})