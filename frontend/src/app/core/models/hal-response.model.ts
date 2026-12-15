export interface HalLink {
  href: string;
}

export interface HalCollection<T> {
  _embedded?: Record<string, T[]>;
}

export function unwrapCollection<T>(response: T[] | HalCollection<T>, key: string): T[] {
  return Array.isArray(response) ? response : response._embedded?.[key] ?? [];
}