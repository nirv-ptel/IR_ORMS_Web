// Pay & Park Management Module Models

export interface PayParkRecord {
  licenseeName: string;
  station: string;
  location: string;
  vehicleCapacity: number | null;
  contractStart: string;
  contractEnd: string;
  annualLicenseFee: number | null;
  amountReceived: number | null;
  status: 'Active' | 'Expired' | 'Under Renewal';
}
