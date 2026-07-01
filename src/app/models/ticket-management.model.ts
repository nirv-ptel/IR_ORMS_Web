// Ticket Management Module Models

export interface StaffPerformance {
  group: string;
  staff: string;
  design: string;
  mobile: string;
  wt: string;
  wtAmt: string;
  ot: string;
  otAmt: string;
  total: string;
  trend: string;
  trains: number;
}

export interface StaffGroup {
  name: string;
  subtitle: string;
  station: string;
  cluster: string;
  createdBy: string;
  staffCount: string;
  status: string;
}
