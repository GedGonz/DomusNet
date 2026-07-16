export interface TypeHome {
  id: number;
  name: string;
  description: string;
  discount: number;
  state: 'ACTIVE' | 'INACTIVE';
}

export interface TypeHomeRequest {
  name: string;
  description: string;
  discount: number;
  state: 'ACTIVE' | 'INACTIVE';
}

export interface TypeHomeResponse {
  id: number;
  name: string;
  description: string;
  discount: number;
  state: 'ACTIVE' | 'INACTIVE';
}