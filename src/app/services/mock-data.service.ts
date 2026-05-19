import { Injectable } from '@angular/core';
import { Customer, Unit, Allocation, Payment } from '../models/catering.model';
import { CoachingData } from '../models/coaching.model';
import { FreightData } from '../models/freight.model';
import { ParcelData } from '../models/parcel.model';

@Injectable({
  providedIn: 'root'
})
export class MockDataService {

  // ═════════════════════════════════════════════════════════════
  // CATERING MOCK DATA
  // ═════════════════════════════════════════════════════════════

  getCateringCustomers(): Customer[] {
    const base: Customer[] = [
      { name: 'Royal Sky Hospitality', email: 'client@royalsky.com', firmType: 'Corporate', contactNumber: '+91 98765 43210', panNumber: 'ABCDE1234F', gstNumber: '27ABCDE1234F1Z5' },
      { name: 'Modern Events Pvt Ltd', email: 'info@modernevents.com', firmType: 'Private', contactNumber: '+91 87654 32109', panNumber: 'XYZPQ5678G', gstNumber: '29XYZPQ5678G1Z3' },
      { name: 'Amit Sharma', email: 'amit.s@gmail.com', firmType: 'Individual', contactNumber: '+91 76543 21098', panNumber: 'PQRST9012H', gstNumber: '27PQRST9012H1Z1' },
      { name: 'Northern Railways Dept.', email: 'procure@nr.gov.in', firmType: 'Government', contactNumber: '+91 11 2341 5678', panNumber: 'GOVTD0001A', gstNumber: '07GOVTD0001A1Z9' },
      { name: 'Sunrise Catering Co.', email: 'ops@sunrisecatering.in', firmType: 'Corporate', contactNumber: '+91 95678 12345', panNumber: 'LMNOP3456I', gstNumber: '24LMNOP3456I1Z7' }
    ];
    const extended: Customer[] = [...base] as Customer[];
    const types: Array<'Corporate' | 'Private' | 'Individual' | 'Government'> = ['Corporate', 'Private', 'Individual', 'Government'];
    const names = ['Kisan Foods', 'Metro Caterers', 'Elite Dining', 'Quick Bites Ltd', 'Grand Feast Co.', 'Indian Rails Catering', 'Premium Thali', 'Star Caterers'];
    for (let i = 0; i < 40; i++) {
      extended.push({
        name: names[i % names.length] + ' ' + i,
        email: 'contact' + i + '@domain.com',
        firmType: types[i % types.length],
        contactNumber: '+91 90000 ' + (10000 + i),
        panNumber: 'TESTP' + (1000 + i) + 'A',
        gstNumber: '27TESTP' + (1000 + i) + 'A1Z' + (i % 9)
      });
    }
    return extended;
  }

  getCateringUnits(): Unit[] {
    const base: Unit[] = [
      { unitTagId: 'CU-0812', category1: 'a', category2: 'a', unitType: 'milk', stationName: 'ADI', platformNumber: '1', annualFee: 120000 },
      { unitTagId: 'CU-0904', category1: 'b', category2: 'a', unitType: 'food', stationName: 'BRC', platformNumber: '2', annualFee: 250000 },
      { unitTagId: 'CU-1103', category1: 'a', category2: 'b', unitType: 'refreshment', stationName: 'ST', platformNumber: '3', annualFee: 180000 },
      { unitTagId: 'CU-1305', category1: 'b', category2: 'b', unitType: 'milk', stationName: 'PNU', platformNumber: '1', annualFee: 95000 }
    ];
    const extended = [...base] as Unit[];
    const cats = ['a', 'b', 'c'];
    const types: Array<'milk' | 'food' | 'refreshment'> = ['milk', 'food', 'refreshment', 'milk'];
    const stations = ['NDLS', 'CSMT', 'ADI', 'ST', 'BRC', 'PNU'];
    for (let i = 1; i <= 45; i++) {
      extended.push({
        unitTagId: 'CU-20' + (i < 10 ? '0' + i : i),
        category1: cats[i % 3],
        category2: cats[(i + 1) % 3],
        unitType: types[i % 4],
        stationName: stations[i % 6],
        platformNumber: '' + ((i % 5) + 1),
        annualFee: 100000 + (i * 5000)
      });
    }
    return extended;
  }

  getCateringAllocations(): Allocation[] {
    const base = [
      { customerId: 'Royal Sky Hospitality', unitId: 'CU-0812', allocationDate: '2024-04-01', commencementDate: '2024-04-15' },
      { customerId: 'Modern Events Pvt Ltd', unitId: 'CU-0904', allocationDate: '2024-05-01', commencementDate: '2024-05-10' },
      { customerId: 'Amit Sharma', unitId: 'CU-1103', allocationDate: '2024-06-01', commencementDate: '2024-06-20' }
    ];
    const extended = [...base] as Allocation[];
    for(let i=1; i<=45; i++) {
      extended.push({
        customerId: 'Customer Firm ' + i,
        unitId: 'CU-30' + (i < 10 ? '0' + i : i),
        allocationDate: '2024-0' + ((i % 8) + 1) + '-01',
        commencementDate: '2024-0' + ((i % 8) + 1) + '-15'
      });
    }
    return extended;
  }

  getCateringPayments(): Payment[] {
    const base = [
      { customerId: 'Royal Sky Hospitality', paymentDate: '2024-04-30', quarter: '1', annualFee: 120000, annualToPay: 30000, penaltyDiscount: 0, comment: 'On time' },
      { customerId: 'Modern Events Pvt Ltd', paymentDate: '2024-07-20', quarter: '2', annualFee: 250000, annualToPay: 62500, penaltyDiscount: 2500, comment: 'Late penalty applied' },
      { customerId: 'Amit Sharma', paymentDate: '2024-10-05', quarter: '3', annualFee: 180000, annualToPay: 45000, penaltyDiscount: 0, comment: '' }
    ];
    const extended = [...base] as Payment[];
    for(let i=1; i<=45; i++) {
      extended.push({
        customerId: 'Customer Firm ' + i,
        paymentDate: '2024-0' + ((i % 8) + 1) + '-' + ((i % 28) + 1),
        quarter: '' + ((i % 4) + 1),
        annualFee: 100000 + (i * 10000),
        annualToPay: 25000 + (i * 2500),
        penaltyDiscount: (i % 5 === 0) ? 1000 : 0,
        comment: (i % 5 === 0) ? 'Late penalty' : 'Cleared'
      });
    }
    return extended;
  }

  // ═════════════════════════════════════════════════════════════
  // COACHING MOCK DATA
  // ═════════════════════════════════════════════════════════════

  getCoachingData(): CoachingData[] {
    const base = [
      { name: 'Rajdhani Exp 12423', station: 'NDLS - GHY', date: '2023-10-24', unresPass: '0', unresEarn: '₹0', resPass: '1240', resEarn: '₹4,50,000' },
      { name: 'Jan Shatabdi 12051', station: 'CSMT - MAO', date: '2023-10-23', unresPass: '650', unresEarn: '₹1,20,000', resPass: '420', resEarn: '₹2,80,000' },
      { name: 'Garib Rath 12204', station: 'ASR - SHC', date: '2023-10-23', unresPass: '0', unresEarn: '₹0', resPass: '890', resEarn: '₹1,15,000' },
      { name: 'Duronto Exp 12214', station: 'YPR - DEE', date: '2023-10-22', unresPass: '0', unresEarn: '₹0', resPass: '720', resEarn: '₹3,95,000' },
      { name: 'Shatabdi Exp 12001', station: 'NDLS - BPL', date: '2023-10-21', unresPass: '200', unresEarn: '₹45,000', resPass: '560', resEarn: '₹2,20,000' }
    ];
    const extended = [...base] as CoachingData[];
    const names = ['Rajdhani Exp', 'Shatabdi Exp', 'Duronto Exp', 'Vande Bharat', 'Intercity Exp'];
    const stations = ['NDLS - GHY', 'CSMT - MAO', 'ASR - SHC', 'YPR - DEE', 'NDLS - BPL'];
    for(let i=1; i<=45; i++) {
      extended.push({
        name: names[i % 5] + ' ' + (12000 + i),
        station: stations[i % 5],
        date: '2023-10-' + ((i % 28) + 1).toString().padStart(2, '0'),
        unresPass: (i * 15).toString(),
        unresEarn: '₹' + (i * 2000).toLocaleString('en-IN'),
        resPass: (500 + i * 20).toString(),
        resEarn: '₹' + (100000 + i * 5000).toLocaleString('en-IN')
      });
    }
    return extended;
  }

  // ═════════════════════════════════════════════════════════════
  // FREIGHT MOCK DATA
  // ═════════════════════════════════════════════════════════════

  getFreightData(): FreightData[] {
    const base = [
      { div: 'ADI', stationFrom: 'ADI', stationTo: 'BRC', units8whlr: 42, rrNumber: 'RR-2024-0012', rrDate: '2024-04-05', invoiceNumber: 'INV-4501', invoiceDate: '2024-04-05', cmdtCode: 'COAL', cnsrCode: 'NTPC01', cnsgCode: 'CSGBRC', frMonthYear: 'APR-2024', weightActl: 2800, ratePerT: 820, distanceCharges: 180000, weightCharges: 22960, basicFreight: 202960, totalFreight: 224500, paymentMode: 'online' },
      { div: 'BRC', stationFrom: 'BRC', stationTo: 'ST', units8whlr: 28, rrNumber: 'RR-2024-0025', rrDate: '2024-04-08', invoiceNumber: 'INV-4502', invoiceDate: '2024-04-08', cmdtCode: 'CEMT', cnsrCode: 'ACC001', cnsgCode: 'CSGST', frMonthYear: 'APR-2024', weightActl: 1960, ratePerT: 960, distanceCharges: 102000, weightCharges: 18816, basicFreight: 120816, totalFreight: 134000, paymentMode: 'cash' },
      { div: 'ADI', stationFrom: 'PNU', stationTo: 'ADI', units8whlr: 18, rrNumber: 'RR-2024-0031', rrDate: '2024-04-12', invoiceNumber: 'INV-4503', invoiceDate: '2024-04-12', cmdtCode: 'IRON', cnsrCode: 'SAIL01', cnsgCode: 'CSGADI', frMonthYear: 'APR-2024', weightActl: 1260, ratePerT: 1100, distanceCharges: 63000, weightCharges: 13860, basicFreight: 76860, totalFreight: 85200, paymentMode: 'online' },
      { div: 'ST', stationFrom: 'ST', stationTo: 'NGP', units8whlr: 35, rrNumber: 'RR-2024-0044', rrDate: '2024-04-15', invoiceNumber: 'INV-4504', invoiceDate: '2024-04-15', cmdtCode: 'GRIN', cnsrCode: 'FCI001', cnsgCode: 'CSGNGP', frMonthYear: 'APR-2024', weightActl: 2450, ratePerT: 750, distanceCharges: 140000, weightCharges: 18375, basicFreight: 158375, totalFreight: 176000, paymentMode: 'cash' }
    ];
    const extended = [...base] as FreightData[];
    const divs = ['ADI', 'BRC', 'ST', 'PNU', 'NGP'];
    const codes = ['COAL', 'CEMT', 'IRON', 'GRIN', 'FERT'];
    for(let i=1; i<=45; i++) {
      extended.push({
        div: divs[i % 5],
        stationFrom: divs[(i+1) % 5],
        stationTo: divs[(i+2) % 5],
        units8whlr: 20 + i,
        rrNumber: 'RR-2024-0' + (100 + i),
        rrDate: '2024-04-' + ((i % 28) + 1).toString().padStart(2, '0'),
        invoiceNumber: 'INV-46' + i,
        invoiceDate: '2024-04-' + ((i % 28) + 1).toString().padStart(2, '0'),
        cmdtCode: codes[i % 5],
        cnsrCode: 'CUST00' + i,
        cnsgCode: 'CSG' + divs[i % 5],
        frMonthYear: 'APR-2024',
        weightActl: 1000 + i * 50,
        ratePerT: 700 + i * 10,
        distanceCharges: 100000 + i * 2000,
        weightCharges: 10000 + i * 500,
        basicFreight: 110000 + i * 2500,
        totalFreight: 120000 + i * 3000,
        paymentMode: (i % 2 === 0 ? 'online' : 'cash') as 'online' | 'cash'
      });
    }
    return extended;
  }

  // ═════════════════════════════════════════════════════════════
  // PARCEL MOCK DATA
  // ═════════════════════════════════════════════════════════════

  getParcelData(): ParcelData[] {
    const base = [
      { id: '#PRL-88219', name: 'Electronics Consignment', station: 'Mumbai Central (BCT)', revenue: '₹2,45,000', weight: '1.2 Tonnes', pkgCount: '150 Units', date: 'Oct 24, 2023', items: 'Non-Perish' },
      { id: '#PRL-88220', name: 'Agricultural Goods', station: 'Nagpur (NGP)', revenue: '₹82,400', weight: '4.5 Tonnes', pkgCount: '80 Bags', date: 'Oct 23, 2023', items: 'Perish' },
      { id: '#PRL-88221', name: 'Auto Spare Parts', station: 'Chennai Central (MAS)', revenue: '₹1,56,000', weight: '0.8 Tonnes', pkgCount: '220 Pkts', date: 'Oct 22, 2023', items: 'Non-Perish' },
      { id: '#PRL-88222', name: 'Textile Shipment', station: 'Surat (ST)', revenue: '₹3,12,700', weight: '2.2 Tonnes', pkgCount: '400 Bales', date: 'Oct 21, 2023', items: 'Luggage' },
      { id: '#PRL-88223', name: 'Pharmaceutical Goods', station: 'Ahmedabad (ADI)', revenue: '₹4,80,000', weight: '0.5 Tonnes', pkgCount: '600 Boxes', date: 'Oct 20, 2023', items: 'Perish' },
      { id: '#PRL-88224', name: 'Industrial Equipment', station: 'Vadodara (BRC)', revenue: '₹7,25,000', weight: '3.8 Tonnes', pkgCount: '12 Units', date: 'Oct 19, 2023', items: 'RMT' }
    ];
    const extended = [...base] as ParcelData[];
    const names = ['Consumer Goods', 'Medical Supplies', 'Automotive Parts', 'Machinery', 'Furniture'];
    const stations = ['Mumbai Central (BCT)', 'Nagpur (NGP)', 'Surat (ST)', 'Ahmedabad (ADI)', 'Vadodara (BRC)'];
    const items: Array<'Non-Perish' | 'Perish' | 'Luggage' | 'RMT'> = ['Non-Perish', 'Perish', 'Luggage', 'RMT'];
    for(let i=1; i<=45; i++) {
      extended.push({
        id: '#PRL-' + (88225 + i),
        name: names[i % 5] + ' ' + i,
        station: stations[i % 5],
        revenue: '₹' + (50000 + i * 15000).toLocaleString('en-IN'),
        weight: (1.0 + (i * 0.1)).toFixed(1) + ' Tonnes',
        pkgCount: (50 + i * 5) + ' Units',
        date: 'Oct ' + ((i % 28) + 1).toString().padStart(2, '0') + ', 2023',
        items: items[i % 4]
      });
    }
    return extended;
  }
}
