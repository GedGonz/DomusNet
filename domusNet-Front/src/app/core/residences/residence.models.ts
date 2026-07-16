export interface Residence {
  id: number;
  name: string;
  location: string;
  telephone: number;
  fundingDate: string; // ISO date string
}

export interface ResidenceRequest {
  name: string;
  location: string;
  telephone: number;
  fundingDate: string; // ISO date string
}

export interface ResidenceResponse {
  id: number;
  name: string;
  location: string;
  telephone: number;
  fundingDate: string; // ISO date string
}