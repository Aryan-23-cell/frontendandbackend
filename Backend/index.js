require('dotenv').config() 
const express = require('express')

const app = express()
const port = 4000
const path = require('path');

const githubData = { 
    "username": "aryan sury"
}

app.use(express.static(path.join(__dirname, '../Frontend')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../Frontend/index.html'));
})

app.get('/github', (req, res) => {
    res.json(githubData);
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`);
})