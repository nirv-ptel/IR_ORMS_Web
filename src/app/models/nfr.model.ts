// Non-Fare Revenue (NFR) Module Models

export interface BiddingPosition {
  licenseeName: string;
  workName: string;
  revenueDetail: string;
  station: string;
  sectionCmi: string;
  fileNumber: string;
  policy: string;
  awardedThrough: string;
  status: 'On-Going' | 'Completed' | 'Terminated' | 'Renewed';
  assetCode: string;
  nitAuctionDate: string;
  loaDate: string;
  periodYears: number | null;
  periodStart: string;
  expiryDate: string;
  yearlyLicenseFee: number | null;
  contractualValue: number | null;
  sdAmount: number | null;
  expectedRevenue: number | null;
  amountReceived: number | null;
  outstanding: number | null;
  areaSqFt: number | null;
  rdnUnits: number | null;
  contactDetails: string;
  remarks: string;
}

export interface McrRevenue {
  licenseeName: string;
  tenderDetail: string;
  revenueAmount: number | null;
  transactionNumber: string;
  paymentDate: string;
  revenueMonth: string;
  paymentMode: string;
  accountAllocation: string;
}

export interface NfrContact {
  contactPerson: string;
  mobile: string;
  email: string;
}

export interface NfrCustomer {
  name: string;
  gstin: string;
  address: string;
  contacts: NfrContact[];
}
