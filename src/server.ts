import express from 'express';

const app= express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Welcome to jennly- Your next adventure awaits!' });
});

app.listen(PORT, () => {
    console.log(`Jennly API is running on http://localhost:${PORT}`);
});