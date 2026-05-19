// Catering Module Models

export interface Customer {
  name: string;
  email: string;
  firmType: 'Corporate' | 'Private' | 'Individual' | 'Government';
  contactNumber: string;
  panNumber: string;
  gstNumber: string;
}

export interface Unit {
  unitTagId: string;
  category1: string;
  category2: string;
  unitType: 'milk' | 'food' | 'refreshment';
  stationName: string;
  platformNumber: string;
  annualFee: number;
}

export interface Allocation {
  customerId: string;
  unitId: string;
  allocationDate: string;
  commencementDate: string;
}

export interface Payment {
  customerId: string;
  paymentDate: string;
  quarter: string;
  annualFee: number;
  annualToPay: number;
  penaltyDiscount: number;
  comment: string;
}
