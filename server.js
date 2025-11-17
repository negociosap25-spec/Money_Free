const express = require('express');
const bodyParser = require('body-parser');
require('dotenv').config();
const app = express();
app.use(bodyParser.json());

app.get('/', (req,res)=>res.json({status:"API online"}));

app.listen(3000, ()=>console.log("Server rodando na porta 3000"));