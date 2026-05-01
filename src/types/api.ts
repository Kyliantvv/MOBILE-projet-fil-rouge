export interface HydraCollection<T> {
  'hydra:member': T[];
  'hydra:totalItems': number;
}

export interface ApiError {
  message: string;
  violations?: { propertyPath: string; message: string }[];
}
