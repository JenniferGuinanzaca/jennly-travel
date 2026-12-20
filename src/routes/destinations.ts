import { Router } from 'express';
import { supabase } from '../supabaseClient.js';

const router = Router();

router.get('/', async (req, res) => {
  const { data, error } = await supabase
    .from('destinations')
    .select('*');

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json(data);
});

router.get('/:id', async (req, res) => {
  //console.log('GET ONE DESTINATION ROUTE HIT!');
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid destination ID.' });
    return;
  }

  const { data, error } = await supabase
    .from('destinations')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  if (!data) {
    res.status(404).json({ error: 'Destination not found.' });
    return;
  }

  res.json(data);
});

export default router;
