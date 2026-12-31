import { PlacementLogisticModel } from '../server/model.ts';

let cachedModel: PlacementLogisticModel | null = null;

/**
 * Lazily initializes and caches the trained logistic regression model
 * across warm Vercel serverless invocations.
 */
export function getPlacementModel(): PlacementLogisticModel {
  if (!cachedModel) {
    cachedModel = new PlacementLogisticModel();
  }
  return cachedModel;
}

export interface ApiRequest {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
}

export interface ApiResponse {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => ApiResponse;
  json: (body: unknown) => void;
}
