import express from 'express';
import { supabase } from './supabaseClient.js';

const app= express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Welcome to jennly- Your next adventure awaits!' });
});

app.listen(PORT, () => {
    console.log(`Jennly API is running on http://localhost:${PORT}`);
});

app.get('/test-db', async (req, res) => {
  const { data, error } = await supabase
    .from('destinations')
    .select('*')
    .limit(1);

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json({
    message: 'Supabase connection successful!',
    data
  });
});