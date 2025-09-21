const mongoose = require('mongoose');

const MONGO_URL = process.env.MONGO_DB;

mongoose.connect(MONGO_URL).then(()=>{
    console.log('MongoDB connected');
}).catch((err) =>{
    console.log('Mongodb not connected Error:',err)
})
