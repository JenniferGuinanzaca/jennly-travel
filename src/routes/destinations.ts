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

export default router;
