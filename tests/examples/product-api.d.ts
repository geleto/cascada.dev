// Application integrations used by headphones.ts.
export function fetchSpecs(product: string): Promise<Record<string, string>>;
export function fetchReviews(product: string): Promise<string[]>;
export function fetchPrice(product: string): Promise<number>;
