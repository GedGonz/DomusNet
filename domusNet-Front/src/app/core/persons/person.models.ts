export interface Person {
  id: number;
  name: string;
  lastname: string;
  phone1: number;
  email1: string;
  phone2: number;
  email2: string;
}

export interface PersonRequest {
  name: string;
  lastname: string;
  phone1: number;
  email1: string;
  phone2: number;
  email2: string;
}

export interface PersonResponse {
  id: number;
  name: string;
  lastname: string;
  phone1: number;
  email1: string;
  phone2: number;
  email2: string;
}