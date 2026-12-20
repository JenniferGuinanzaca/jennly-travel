import express from 'express';
import destinationsRouter from './routes/destinations.js';

const app= express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.use((req, res, next) => {
  console.log(req.method, req.path);
  next();
});

app.get('/', (req, res) => {
    res.json({ message: 'Welcome to jennly- Your next adventure awaits!' });
});

app.use('/destinations', destinationsRouter);

app.listen(PORT, () => {
    console.log(`Jennly API is running on http://localhost:${PORT}`);
});
