require('dotenv').config();

const express = require('express')
const app = express()

app.get('/', (req, res)=>{
    res.send("Server App is Created")
})

app.listen(process.env.PORT , ()=>{
    console.log(`Server is running on ${process.env.PORT}`);
    
})