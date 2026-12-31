import { getPlacementModel, type ApiRequest, type ApiResponse } from './_model.ts';

export default function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const model = getPlacementModel();
  res.status(200).json({
    isDemo: model.isDemo,
    metrics: model.metrics,
  });
}
