// Parcel Module Model

export interface ParcelData {
  id: string;
  name: string;
  station: string;
  revenue: string;
  weight: string;
  pkgCount: string;
  date: string;
  items: 'Perish' | 'Non-Perish' | 'Luggage' | 'RMT';
}
