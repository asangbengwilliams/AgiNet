const express = require("express")
const cors = require("cors")
const app = express()
const createTables = require('./src/db/init')
const path = require('path')

createTables()
.then(()=> console.log("tables created"))
.catch(err => console.error("tables not created:",err)) // using the .then and .catch since yhe mysql uses promises



app.use(cors())
app.use(express.json())
createTables();

// this API controls which which part of the server is running or down
app.get('/health',(req,res)=>{
    console.log({status:"OK", message: "server is running"})
})

app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'../FrontEnd/Dashboard.html'));
})


module.exports = app 