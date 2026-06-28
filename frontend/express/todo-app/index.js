
const express = require('express')
const app = express()
const connectDB = require('./config/db');
app.use(express.json())
connectDB();
const userRoutes = require('./user.routes')
app.use('/api/users',userRoutes)
app.listen(4000,()=>{
    console.log('app running on 4000')
})