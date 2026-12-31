import { validatePredictionInput } from '../src/lib/validation.ts';
import { getPlacementModel, type ApiRequest, type ApiResponse } from './_model.ts';

export default function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  let body: unknown = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      res.status(400).json({ error: 'Malformed JSON request body.' });
      return;
    }
  }

  const validation = validatePredictionInput(body);
  if (!validation.ok || !validation.data) {
    res.status(400).json({
      error: 'Invalid prediction inputs.',
      fields: validation.errors,
    });
    return;
  }

  const model = getPlacementModel();
  const result = model.predict(validation.data);
  res.status(200).json(result);
}
