import express from 'express';

const app = express();
const port = 3000;
const name = process.env.NAME || 'server';

app.get('/', (req, res)=>{
    res.send(`Hello from ${name} on port ${port}`);
})

app.listen(port,()=>{
    console.log(`Hello from ${name} on port ${port}`);
})