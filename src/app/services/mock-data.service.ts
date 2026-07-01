import { Injectable } from '@angular/core';
import { Customer, Unit, Allocation, Payment } from '../models/catering.model';
import { CoachingData } from '../models/coaching.model';
import { FreightData } from '../models/freight.model';
import { ParcelData } from '../models/parcel.model';
import { PayParkRecord } from '../models/pay-park.model';
import { BiddingPosition, McrRevenue, NfrCustomer } from '../models/nfr.model';
import { TaskItem } from '../models/task.model';
import { RevenueTarget, StationInfo } from '../models/settings.model';
import { StaffPerformance, StaffGroup } from '../models/ticket-management.model';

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
  // ═════════════════════════════════════════════════════════════
  // PAY & PARK MOCK DATA
  // ═════════════════════════════════════════════════════════════

  getPayParkData(): PayParkRecord[] {
    const base: PayParkRecord[] = [
      { licenseeName: 'Ahmedabad Parking Solutions', station: 'Ahmedabad (ADI)', location: 'Circulating Area - Gate 1', vehicleCapacity: 220, contractStart: '2024-01-01', contractEnd: '2026-12-31', annualLicenseFee: 1850000, amountReceived: 1850000, status: 'Active' },
      { licenseeName: 'Metro Park Management', station: 'Vadodara (BRC)', location: 'Circulating Area - Gate 2', vehicleCapacity: 150, contractStart: '2023-04-01', contractEnd: '2025-03-31', annualLicenseFee: 1120000, amountReceived: 980000, status: 'Under Renewal' },
      { licenseeName: 'Surat Vehicle Park Co.', station: 'Surat (ST)', location: 'Multi-Level Parking Plaza', vehicleCapacity: 340, contractStart: '2022-07-01', contractEnd: '2024-06-30', annualLicenseFee: 2450000, amountReceived: 2450000, status: 'Expired' },
      { licenseeName: 'Rajkot Parking Services', station: 'Rajkot (RJT)', location: 'Circulating Area - Main Gate', vehicleCapacity: 95, contractStart: '2024-04-01', contractEnd: '2027-03-31', annualLicenseFee: 680000, amountReceived: 340000, status: 'Active' }
    ];
    const extended = [...base];
    const stations = ['Ahmedabad (ADI)', 'Vadodara (BRC)', 'Surat (ST)', 'Rajkot (RJT)', 'Bhavnagar (BVC)', 'Anand (ANND)'];
    const statuses: Array<'Active' | 'Expired' | 'Under Renewal'> = ['Active', 'Active', 'Active', 'Under Renewal', 'Expired'];
    for (let i = 1; i <= 30; i++) {
      extended.push({
        licenseeName: 'Parking Contractor ' + i,
        station: stations[i % stations.length],
        location: 'Circulating Area - Gate ' + ((i % 4) + 1),
        vehicleCapacity: 80 + i * 5,
        contractStart: '2024-0' + ((i % 8) + 1) + '-01',
        contractEnd: '2026-0' + ((i % 8) + 1) + '-01',
        annualLicenseFee: 500000 + i * 25000,
        amountReceived: 400000 + i * 20000,
        status: statuses[i % statuses.length]
      });
    }
    return extended;
  }

  // ═════════════════════════════════════════════════════════════
  // NFR (NON-FARE REVENUE) MOCK DATA
  // ═════════════════════════════════════════════════════════════

  getNfrBiddingPositions(): BiddingPosition[] {
    const base: BiddingPosition[] = [
      { licenseeName: 'OOH Advertising Pvt Ltd', workName: 'OOH Advertisement Rights', revenueDetail: 'Advt hoarding rights', station: 'Ahmedabad (ADI)', sectionCmi: 'ADI-GNB', fileNumber: '25881', policy: 'Policy-2023/OOH', awardedThrough: 'E-Auction', status: 'On-Going', assetCode: 'AC-1042', nitAuctionDate: '2024-01-15', loaDate: '2024-02-01', periodYears: 5, periodStart: '2024-02-01', expiryDate: '2029-01-31', yearlyLicenseFee: 1250000, contractualValue: 6250000, sdAmount: 625000, expectedRevenue: 1300000, amountReceived: 1250000, outstanding: 50000, areaSqFt: 1200, rdnUnits: 8, contactDetails: 'Rakesh Mehta, +91 98250 11223', remarks: 'Renewal due in FY 28-29' },
      { licenseeName: 'Skyline Media Solutions', workName: 'Digital Screen Advertisement', revenueDetail: 'LED display advertising', station: 'Vadodara (BRC)', sectionCmi: 'BRC-CMI', fileNumber: '25882', policy: 'Policy-2023/DIG', awardedThrough: 'Open Tender', status: 'On-Going', assetCode: 'AC-1043', nitAuctionDate: '2023-11-10', loaDate: '2023-12-01', periodYears: 3, periodStart: '2023-12-01', expiryDate: '2026-11-30', yearlyLicenseFee: 820000, contractualValue: 2460000, sdAmount: 246000, expectedRevenue: 850000, amountReceived: 820000, outstanding: 30000, areaSqFt: 400, rdnUnits: 4, contactDetails: 'Priya Shah, +91 99250 44556', remarks: '' },
      { licenseeName: 'Western Kiosk Enterprises', workName: 'Book Stall & Kiosk Rights', revenueDetail: 'Retail kiosk space', station: 'Surat (ST)', sectionCmi: 'ST-CMI', fileNumber: '25883', policy: 'Policy-2022/KSK', awardedThrough: 'E-Auction', status: 'Renewed', assetCode: 'AC-1044', nitAuctionDate: '2022-06-05', loaDate: '2022-07-01', periodYears: 5, periodStart: '2022-07-01', expiryDate: '2027-06-30', yearlyLicenseFee: 380000, contractualValue: 1900000, sdAmount: 190000, expectedRevenue: 400000, amountReceived: 380000, outstanding: 20000, areaSqFt: 150, rdnUnits: 2, contactDetails: 'Sanjay Patel, +91 97250 33221', remarks: 'Renewed for another term' }
    ];
    const extended = [...base];
    const stations = ['Ahmedabad (ADI)', 'Vadodara (BRC)', 'Surat (ST)', 'Rajkot (RJT)', 'Anand (ANND)'];
    const statuses: Array<'On-Going' | 'Completed' | 'Terminated' | 'Renewed'> = ['On-Going', 'On-Going', 'Renewed', 'Completed'];
    for (let i = 1; i <= 30; i++) {
      extended.push({
        licenseeName: 'NFR Licensee ' + i,
        workName: 'Non-Fare Asset ' + i,
        revenueDetail: 'Revenue stream ' + i,
        station: stations[i % stations.length],
        sectionCmi: 'SEC-' + (100 + i),
        fileNumber: '' + (25900 + i),
        policy: 'Policy-2024/' + i,
        awardedThrough: (i % 2 === 0) ? 'E-Auction' : 'Open Tender',
        status: statuses[i % statuses.length],
        assetCode: 'AC-' + (1100 + i),
        nitAuctionDate: '2024-0' + ((i % 8) + 1) + '-05',
        loaDate: '2024-0' + ((i % 8) + 1) + '-20',
        periodYears: (i % 5) + 1,
        periodStart: '2024-0' + ((i % 8) + 1) + '-20',
        expiryDate: '2029-0' + ((i % 8) + 1) + '-20',
        yearlyLicenseFee: 300000 + i * 15000,
        contractualValue: 1500000 + i * 60000,
        sdAmount: 150000 + i * 6000,
        expectedRevenue: 320000 + i * 15000,
        amountReceived: 280000 + i * 14000,
        outstanding: 20000 + i * 500,
        areaSqFt: 100 + i * 10,
        rdnUnits: (i % 6) + 1,
        contactDetails: 'Contact Person ' + i + ', +91 90000 ' + (10000 + i),
        remarks: ''
      });
    }
    return extended;
  }

  getNfrRevenue(): McrRevenue[] {
    const base: McrRevenue[] = [
      { licenseeName: 'OOH Advertising Pvt Ltd', tenderDetail: 'Advt Board', revenueAmount: 312500, transactionNumber: 'ES25F10012', paymentDate: '2026-07-01', revenueMonth: 'July, 2026', paymentMode: 'IREPS', accountAllocation: 'Z-613-OOH' },
      { licenseeName: 'Skyline Media Solutions', tenderDetail: 'Digital Screen', revenueAmount: 205000, transactionNumber: 'ES25F10045', paymentDate: '2026-06-15', revenueMonth: 'June, 2026', paymentMode: 'NEFT', accountAllocation: 'Z-614-DIG' },
      { licenseeName: 'Western Kiosk Enterprises', tenderDetail: 'Book Stall Rent', revenueAmount: 95000, transactionNumber: 'ES25F10078', paymentDate: '2026-06-05', revenueMonth: 'June, 2026', paymentMode: 'Cheque', accountAllocation: 'Z-615-KSK' }
    ];
    const extended = [...base];
    const modes = ['IREPS', 'NEFT', 'Cheque', 'Cash'];
    for (let i = 1; i <= 30; i++) {
      extended.push({
        licenseeName: 'NFR Licensee ' + (i % 30 + 1),
        tenderDetail: 'Revenue Entry ' + i,
        revenueAmount: 50000 + i * 8000,
        transactionNumber: 'ES25F' + (10100 + i),
        paymentDate: '2026-0' + ((i % 6) + 1) + '-' + ((i % 28) + 1).toString().padStart(2, '0'),
        revenueMonth: ['January', 'February', 'March', 'April', 'May', 'June'][i % 6] + ', 2026',
        paymentMode: modes[i % modes.length],
        accountAllocation: 'Z-6' + (10 + (i % 9)) + '-NFR'
      });
    }
    return extended;
  }

  getNfrCustomers(): NfrCustomer[] {
    const base: NfrCustomer[] = [
      { name: 'OOH Advertising Pvt Ltd', gstin: '24AABCO1234F1Z5', address: 'Ashram Road, Ahmedabad, Gujarat', contacts: [{ contactPerson: 'Rakesh Mehta', mobile: '+91 98250 11223', email: 'rakesh@oohadvt.com' }] },
      { name: 'Skyline Media Solutions', gstin: '24AABCS5678G1Z3', address: 'Alkapuri, Vadodara, Gujarat', contacts: [{ contactPerson: 'Priya Shah', mobile: '+91 99250 44556', email: 'priya@skylinemedia.com' }] },
      { name: 'Western Kiosk Enterprises', gstin: '24AABCW9012H1Z1', address: 'Ring Road, Surat, Gujarat', contacts: [{ contactPerson: 'Sanjay Patel', mobile: '+91 97250 33221', email: 'sanjay@westernkiosk.com' }] }
    ];
    const extended = [...base];
    for (let i = 1; i <= 30; i++) {
      extended.push({
        name: 'NFR Customer ' + i,
        gstin: '24TESTC' + (1000 + i) + 'A1Z' + (i % 9),
        address: 'Address line ' + i + ', Gujarat',
        contacts: [{ contactPerson: 'Contact ' + i, mobile: '+91 90000 ' + (20000 + i), email: 'contact' + i + '@nfr.com' }]
      });
    }
    return extended;
  }

  // ═════════════════════════════════════════════════════════════
  // TASK MOCK DATA
  // ═════════════════════════════════════════════════════════════

  getTaskData(): TaskItem[] {
    const base: TaskItem[] = [
      { taskId: 'TSK-001', category: 'Infrastructure', description: 'Platform renovation at ADI station', responsibleOfficer: 'DRM ADI', executingOfficer: 'SSE Works', targetDate: '2024-06-30', remark: 'In progress', status: 'Pending' },
      { taskId: 'TSK-002', category: 'Safety', description: 'Fire safety audit – BRC division', responsibleOfficer: 'ADSTE', executingOfficer: 'ASTE BRC', targetDate: '2024-05-15', remark: 'Audit scheduled', status: 'Pending' },
      { taskId: 'TSK-003', category: 'Operations', description: 'Train timing optimization Q2', responsibleOfficer: 'DRM ST', executingOfficer: 'SR.DCM', targetDate: '2024-07-01', remark: 'Data collection', status: 'Completed' },
      { taskId: 'TSK-004', category: 'HR', description: 'Recruitment drive for Group D', responsibleOfficer: 'DRM PNU', executingOfficer: 'SPO PNU', targetDate: '2024-08-10', remark: '', status: 'Pending' },
      { taskId: 'TSK-005', category: 'Finance', description: 'Annual budget reconciliation FY25', responsibleOfficer: 'FA&CAO', executingOfficer: 'Sr. AAO', targetDate: '2024-05-31', remark: 'Under review', status: 'Completed' },
      { taskId: 'TSK-006', category: 'IT', description: 'IRMS software deployment', responsibleOfficer: 'CMT', executingOfficer: 'IT Cell ADI', targetDate: '2024-09-30', remark: 'Testing phase', status: 'Pending' }
    ];
    const extended = [...base];
    const categories = ['Infrastructure', 'Safety', 'Operations', 'HR', 'Finance', 'IT'];
    const officers = ['DRM ADI', 'DRM BRC', 'DRM ST', 'DRM RJT', 'ADSTE', 'FA&CAO'];
    for (let i = 7; i <= 40; i++) {
      extended.push({
        taskId: 'TSK-' + String(i).padStart(3, '0'),
        category: categories[i % categories.length],
        description: 'Operational task item #' + i + ' for divisional review',
        responsibleOfficer: officers[i % officers.length],
        executingOfficer: 'Officer ' + i,
        targetDate: '2024-0' + ((i % 8) + 1) + '-' + ((i % 28) + 1).toString().padStart(2, '0'),
        remark: (i % 4 === 0) ? 'Under review' : '',
        status: (i % 3 === 0) ? 'Completed' : 'Pending'
      });
    }
    return extended;
  }

  // ═════════════════════════════════════════════════════════════
  // SETTINGS MOCK DATA
  // ═════════════════════════════════════════════════════════════

  getRevenueTargets(): RevenueTarget[] {
    const base: RevenueTarget[] = [
      { category: 'Freight', icon: 'fa-regular fa-box', iconBg: 'bg-blue-500/10 text-blue-400 border-blue-500', val: '₹ 500 Cr', date: '2024-10-12', perf: 75, perfColor: 'bg-emerald-500' },
      { category: 'Parcel', icon: 'fa-regular fa-truck', iconBg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500', val: '₹ 120 Cr', date: '2024-10-10', perf: 42, perfColor: 'bg-amber-500' },
      { category: 'Pay & Park', icon: 'fa-solid fa-parking', iconBg: 'bg-amber-500/10 text-amber-500 border-amber-500', val: '₹ 45 Cr', date: '2024-10-05', perf: 60, perfColor: 'bg-blue-500' },
      { category: 'Catering', icon: 'fa-regular fa-cutlery', iconBg: 'bg-pink-500/10 text-pink-400 border-pink-500', val: '₹ 85 Cr', date: '2024-10-08', perf: 88, perfColor: 'bg-emerald-500' },
      { category: 'Coaching', icon: 'fa-regular fa-users', iconBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500', val: '₹ 210 Cr', date: '2024-10-11', perf: 54, perfColor: 'bg-blue-500' },
      { category: 'Non-Fare Revenue', icon: 'fa-regular fa-hand-holding-dollar', iconBg: 'bg-orange-500/10 text-orange-400 border-orange-500', val: '₹ 35 Cr', date: '2024-10-09', perf: 68, perfColor: 'bg-emerald-500' }
    ];
    const extended = [...base];
    const cats = ['Freight', 'Parcel', 'Catering', 'Coaching', 'Pay & Park'];
    const icons = ['fa-regular fa-box', 'fa-regular fa-truck', 'fa-regular fa-cutlery', 'fa-regular fa-users', 'fa-solid fa-parking'];
    const colors = ['bg-blue-500/10 text-blue-400 border-blue-500', 'bg-indigo-500/10 text-indigo-400 border-indigo-500', 'bg-amber-500/10 text-amber-500 border-amber-500'];
    for (let i = 1; i <= 12; i++) {
      extended.push({
        category: cats[i % cats.length] + ' Zone ' + i,
        icon: icons[i % icons.length],
        iconBg: colors[i % colors.length],
        val: '₹ ' + (20 + i * 5) + ' Cr',
        date: '2024-10-' + ((i % 28) + 1).toString().padStart(2, '0'),
        perf: 40 + (i * 3) % 55,
        perfColor: (i % 3 === 0) ? 'bg-amber-500' : 'bg-emerald-500'
      });
    }
    return extended;
  }

  getStations(): StationInfo[] {
    const base: StationInfo[] = [
      { code: 'ADI', city: 'Ahmedabad', state: 'Gujarat' },
      { code: 'ST', city: 'Surat', state: 'Gujarat' },
      { code: 'BRC', city: 'Vadodara', state: 'Gujarat' },
      { code: 'BCT', city: 'Mumbai', state: 'Maharashtra' },
      { code: 'BVI', city: 'Borivali', state: 'Maharashtra' }
    ];
    const extended = [...base];
    const cities = ['Rajkot', 'Anand', 'Bhavnagar', 'Nadiad', 'Bharuch', 'Valsad'];
    for (let i = 1; i <= 20; i++) {
      extended.push({
        code: 'ST' + (100 + i),
        city: cities[i % cities.length] + ' ' + i,
        state: 'Gujarat'
      });
    }
    return extended;
  }

  // ═════════════════════════════════════════════════════════════
  // TICKET MANAGEMENT MOCK DATA
  // ═════════════════════════════════════════════════════════════

  getStaffPerformance(): StaffPerformance[] {
    const base: StaffPerformance[] = [
      { group: 'NORTH_A1', staff: 'Rajesh Kumar', design: 'CTI', mobile: '9876543210', wt: '45', wtAmt: '₹12,500', ot: '122', otAmt: '₹45,200', total: '₹57,700', trend: '+8.2%', trains: 12 },
      { group: 'WEST_B2', staff: 'Amit Sharma', design: 'TTE', mobile: '9822334455', wt: '28', wtAmt: '₹8,400', ot: '95', otAmt: '₹32,150', total: '₹40,550', trend: '+5.4%', trains: 8 },
      { group: 'EAST_C1', staff: 'Suman Gupta', design: 'Sr. TTE', mobile: '9766554411', wt: '62', wtAmt: '₹18,900', ot: '156', otAmt: '₹62,000', total: '₹80,900', trend: '+12.1%', trains: 15 },
      { group: 'SOUTH_D4', staff: 'Vijay Pratap', design: 'TTE', mobile: '9111223344', wt: '12', wtAmt: '₹3,200', ot: '44', otAmt: '₹15,800', total: '₹19,000', trend: '-2.3%', trains: 4 },
      { group: 'WEST_B3', staff: 'Harsh Patel', design: 'Dy. CTI', mobile: '9898982211', wt: '34', wtAmt: '₹10,200', ot: '78', otAmt: '₹28,600', total: '₹38,800', trend: '+4.1%', trains: 9 }
    ];
    const extended = [...base];
    const groups = ['NORTH_A1', 'WEST_B2', 'EAST_C1', 'SOUTH_D4', 'WEST_B3'];
    const designs = ['TTE', 'Sr. TTE', 'CTI', 'Dy. CTI'];
    const names = ['Ramesh Iyer', 'Neha Joshi', 'Kiran Rao', 'Manish Verma', 'Deepa Nair', 'Arjun Singh'];
    for (let i = 1; i <= 35; i++) {
      const wt = 10 + (i * 3) % 60;
      const ot = 40 + (i * 5) % 150;
      const total = wt * 280 + ot * 380;
      extended.push({
        group: groups[i % groups.length],
        staff: names[i % names.length] + ' ' + i,
        design: designs[i % designs.length],
        mobile: '9' + (700000000 + i * 137),
        wt: '' + wt,
        wtAmt: '₹' + (wt * 280).toLocaleString('en-IN'),
        ot: '' + ot,
        otAmt: '₹' + (ot * 380).toLocaleString('en-IN'),
        total: '₹' + total.toLocaleString('en-IN'),
        trend: (i % 4 === 0 ? '-' : '+') + (1 + (i % 12)) + '.' + (i % 9) + '%',
        trains: 3 + (i % 15)
      });
    }
    return extended;
  }

  getStaffGroups(): StaffGroup[] {
    const base: StaffGroup[] = [
      { name: 'Group I', subtitle: 'Central Operations', station: 'Mumbai CSMT', cluster: 'Cluster A', createdBy: 'Rajesh Khanna', staffCount: '42 Personnel', status: 'ACTIVE' },
      { name: 'Group II', subtitle: 'Regional Logistics', station: 'Pune Jn', cluster: 'Cluster B', createdBy: 'Ananya Sharma', staffCount: '35 Personnel', status: 'ACTIVE' },
      { name: 'Group III', subtitle: 'Secondary Support', station: 'Nagpur Main', cluster: 'Cluster D', createdBy: 'Vikram Malhotra', staffCount: '28 Personnel', status: 'STANDBY' },
      { name: 'Group IV', subtitle: 'Regional Operations', station: 'Surat', cluster: 'Cluster C', createdBy: 'Raju Thakore', staffCount: '31 Personnel', status: 'ACTIVE' },
      { name: 'Group V', subtitle: 'Night Vigilance', station: 'Ahmedabad Jn', cluster: 'Cluster A', createdBy: 'Hitesh Thakore', staffCount: '22 Personnel', status: 'ACTIVE' }
    ];
    const extended = [...base];
    const stations = ['Mumbai CSMT', 'Pune Jn', 'Nagpur Main', 'Surat', 'Ahmedabad Jn', 'Vadodara'];
    const clusters = ['Cluster A', 'Cluster B', 'Cluster C', 'Cluster D'];
    for (let i = 6; i <= 18; i++) {
      extended.push({
        name: 'Group ' + i,
        subtitle: 'Operational Unit ' + i,
        station: stations[i % stations.length],
        cluster: clusters[i % clusters.length],
        createdBy: 'Officer ' + i,
        staffCount: (15 + i) + ' Personnel',
        status: (i % 3 === 0) ? 'STANDBY' : 'ACTIVE'
      });
    }
    return extended;
  }

}
