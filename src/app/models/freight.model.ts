// Freight Module Model

export interface FreightData {
  div: string;
  stationFrom: string;
  stationTo: string;
  units8whlr: number;
  rrNumber: string;
  rrDate: string;
  invoiceNumber: string;
  invoiceDate: string;
  cmdtCode: string;
  cnsrCode: string;
  cnsgCode: string;
  frMonthYear: string;
  weightActl: number;
  ratePerT: number;
  distanceCharges: number;
  weightCharges: number;
  basicFreight: number;
  totalFreight: number;
  paymentMode: 'online' | 'cash';
}
