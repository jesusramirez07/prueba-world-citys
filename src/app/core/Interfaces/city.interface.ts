export interface City {
  id: string;
  name: string;
  country: string;
  region?: string;
  lat: number;
  lon: number;
  flagEmoji?: string;
  funFacts?: string[]
}
