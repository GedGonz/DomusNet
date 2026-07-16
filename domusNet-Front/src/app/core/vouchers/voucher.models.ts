import { Home } from '../homes/home.models';

export interface Voucher {
  id: number;
  concept: string;
  amount: number;
  numReference: string;
  photo: string;
  dateRecord: string; // ISO date string
  periodInit: string; // ISO date string
  periodEnd: string; // ISO date string
  state: 'PENDING' | 'APPROVED' | 'REJECTED';
  typeVoucher: 'TRANSFER' | 'BANK_DEPOSIT';
  home: Home;
  user?: {
    id: number;
    username: string;
  };
}

export interface VoucherRequest {
  concept: string;
  amount: number;
  numReference: string;
  dateRecord: string; // ISO date string
  periodInit: string; // ISO date string
  periodEnd: string; // ISO date string
  typeVoucher: 'TRANSFER' | 'BANK_DEPOSIT';
  home: Home;
  resourceFile?: File;
}

export interface VoucherResponse {
  id: number;
  concept: string;
  amount: number;
  numReference: string;
  photo: string;
  dateRecord: string; // ISO date string
  periodInit: string; // ISO date string
  periodEnd: string; // ISO date string
  state: 'PENDING' | 'APPROVED' | 'REJECTED';
  typeVoucher: 'TRANSFER' | 'BANK_DEPOSIT';
  home: Home;
  user?: {
    id: number;
    username: string;
  };
}