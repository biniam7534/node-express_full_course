const express = require('express');
const app  = express();

const PORT = 3000;
console.log('hello world');
console.log("binam ");

app.get('/', (req, res) => {
    res.send('<h1>hello world</h1>');
    
})

app.get('/dashboard', (req, res) => {
    console.log('hi i am in biniam dashboard');
  res.send('<h1> dashboard page </h1>');
});

app.get('/data', (req, res)=> {
   res.send(`
    <body
    style="background:pink;
    color: Blue;">
    <h1>DataTransfer;</h1>
    <p>${JSON.stringify(data)}</p>
    </body>`)
})

app.post('/api/data', (req, res) => {
   const newEntry = req.body;
})
app.listen(PORT, () => { console.log(`server is running on port ${PORT}`)})