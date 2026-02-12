
import { School, Equipment, PMReport, TechnicianKPI, Technician } from './types';

export const ZONE_INFO = {
  daerah: 'KINTA UTARA',
  nama: 'DATO PANGLIMA KINTA',
  jumlahJTK: 6,
  pecahanJantina: { lelaki: 3, perempuan: 3 },
  jumlahSekolah: 24
};

export const ALL_TECHNICIANS: Technician[] = [
  { 
    id: 'tech-001', 
    name: 'NOORASRI BIN DIN', 
    position: 'PPTM (KETUA ZON)', 
    fileNo: '-', 
    grade: 'FA29(KUP)', 
    email: 'noorasri.din@moe.gov.my', 
    phone: '012-5455064', 
    role: 'Ketua Zon' 
  },
  { 
    id: 'tech-002', 
    name: 'KATLIN MARY A/P ROBERT', 
    position: 'PPTM (PENOLONG)', 
    fileNo: '55578', 
    grade: 'FA29(KUP)', 
    email: 'katlinmary@moe.gov.my', 
    phone: '012-5255705', 
    role: 'Penolong' 
  },
  { 
    id: 'tech-003', 
    name: 'MOHAMED RAZIF BIN MOHAMED AZIDIN', 
    position: 'PPTM', 
    fileNo: '-', 
    grade: 'FA29(KUP)', 
    email: 'razif.azidin@moe.gov.my', 
    phone: '011-13138148', 
    role: 'Juruteknik' 
  },
  { 
    id: 'tech-004', 
    name: 'MUHAMAD HAZWAN BIN ZAINUDDIN', 
    position: 'PPTM', 
    fileNo: 'A17209', 
    grade: 'FA29(KUP)', 
    email: 'muhamadhazwan@moe.gov.my', 
    phone: '012-3961500', 
    role: 'Juruteknik' 
  },
  { 
    id: 'tech-005', 
    name: 'NOOR HARISON BT ISMAIL', 
    position: 'PPTM', 
    fileNo: 'A23828', 
    grade: 'FA29(KUP)', 
    email: 'noorharison@moe.gov.my', 
    phone: '012-5140982', 
    role: 'Juruteknik' 
  },
  { 
    id: 'tech-006', 
    name: 'NURHASINA BT IBRAHIM', 
    position: 'PPTM', 
    fileNo: 'A32934', 
    grade: 'FA29(KUP)', 
    email: 'nurhasina.ibra@moe.gov.my', 
    phone: '019-5570856', 
    role: 'Juruteknik' 
  },
];

export const MOCK_SCHOOLS: School[] = [
  // NOORASRI BIN DIN
  { id: 'sch-1', name: 'SMK BUNTONG', code: 'AEA2060', technicianId: 'tech-001' },
  { id: 'sch-2', name: "SK DATO' PANGLIMA KINTA", code: 'ABA2010', technicianId: 'tech-001' },
  { id: 'sch-3', name: 'SK ST. MICHAEL', code: 'ABB2080', technicianId: 'tech-001' },
  { id: 'sch-4', name: 'SJKC SAM TET', code: 'ABC2102', technicianId: 'tech-001' },
  // KATLIN MARY A/P ROBERT
  { id: 'sch-5', name: 'SJKC YUH HUA', code: 'ABC2104', technicianId: 'tech-002' },
  { id: 'sch-6', name: 'SJKT KERAJAAN', code: 'ABD2159', technicianId: 'tech-002' },
  { id: 'sch-7', name: 'SJKC MIN TET', code: 'ABC2106', technicianId: 'tech-002' },
  { id: 'sch-8', name: 'SK BUNTONG', code: 'ABA2066', technicianId: 'tech-002' },
  // MOHAMED RAZIF BIN MOHAMED AZIDIN
  { id: 'sch-9', name: 'KOLEJ TINGKATAN ENAM SERI IPOH', code: 'AEB2061', technicianId: 'tech-003' },
  { id: 'sch-10', name: 'SMK SAM TET', code: 'AEB2053', technicianId: 'tech-003' },
  { id: 'sch-11', name: 'SEKOLAH RAJA PEREMPUAN TAAYAH', code: 'AFA2003', technicianId: 'tech-003' },
  { id: 'sch-12', name: 'SJKC YUK CHOY', code: 'ABC2100', technicianId: 'tech-003' },
  // MUHAMAD HAZWAN BIN ZAINUDDIN
  { id: 'sch-13', name: 'SK JALAN PANGLIMA BUKIT GANTANG', code: 'ABA2011', technicianId: 'tech-004' },
  { id: 'sch-14', name: 'SJKT METHODIST', code: 'ABD2163', technicianId: 'tech-004' },
  { id: 'sch-15', name: 'SMK ST. MICHAEL', code: 'AEB2044', technicianId: 'tech-004' },
  { id: 'sch-16', name: 'SJKT ST PHILOMENA CONVENT', code: 'ABD2160', technicianId: 'tech-004' },
  // NOOR HARISON BT ISMAIL
  { id: 'sch-17', name: 'SMK METHODIST (ACS)', code: 'AEB2045', technicianId: 'tech-005' },
  { id: 'sch-18', name: 'SJKT PERAK SANGEETHA SABAH', code: 'ABD2161', technicianId: 'tech-005' },
  { id: 'sch-19', name: 'SJKT CHETTIARS', code: 'ABD2164', technicianId: 'tech-005' },
  { id: 'sch-20', name: 'SMK SRI PUTERI', code: 'AEB2057', technicianId: 'tech-005' },
  // NURHASINA BT IBRAHIM
  { id: 'sch-21', name: 'SJKC PERAK', code: 'ABC2101', technicianId: 'tech-006' },
  { id: 'sch-22', name: 'SMK SUNGAI PARI', code: 'AEB2058', technicianId: 'tech-006' },
  { id: 'sch-23', name: 'SJKC GUNTONG', code: 'ABC2111', technicianId: 'tech-006' },
  { id: 'sch-24', name: 'SK JALAN PANGLIMA BUKIT GANTANG (2)', code: 'ABA2011', technicianId: 'tech-006' },
];

export const MOCK_EQUIPMENT: Equipment[] = [
  { id: 'eq-1', serialNumber: 'LAP-1001', name: 'Dell Latitude 3420', type: 'Laptop', schoolId: 'sch-1', status: 'Aktif', purchaseYear: 2021 },
  { id: 'eq-2', serialNumber: 'PRN-2002', name: 'HP LaserJet Pro', type: 'Printer', schoolId: 'sch-1', status: 'Rosak', purchaseYear: 2019 },
  { id: 'eq-3', serialNumber: 'PC-3003', name: 'Acer Veriton', type: 'PC', schoolId: 'sch-2', status: 'Aktif', purchaseYear: 2022 },
  { id: 'eq-4', serialNumber: 'PRJ-4004', name: 'Epson EB-X06', type: 'Projector', schoolId: 'sch-3', status: 'Aktif', purchaseYear: 2020 },
  { id: 'eq-5', serialNumber: 'SRV-5005', name: 'HP ProLiant', type: 'Server', schoolId: 'sch-4', status: 'Aktif', purchaseYear: 2018 },
  { id: 'eq-6', serialNumber: 'LAP-1002', name: 'Lenovo ThinkPad', type: 'Laptop', schoolId: 'sch-2', status: 'Dalam Pembaikan', purchaseYear: 2022 },
];

export const MOCK_PM_REPORTS: PMReport[] = [
  { id: 'pm-1', date: '2024-05-01', schoolId: 'sch-1', equipmentId: 'eq-1', technicianId: 'tech-001', findings: 'Semua dalam keadaan baik.', status: 'Selesai' },
  { id: 'pm-2', date: '2024-05-10', schoolId: 'sch-2', equipmentId: 'eq-3', technicianId: 'tech-001', findings: 'Habuk dibersihkan, kipas berfungsi.', status: 'Selesai' },
];

export const MOCK_KPI: TechnicianKPI = {
  technicianId: 'tech-001',
  pmCompletionRate: 85,
  uptimeRate: 98,
  responseRate: 92,
  resolvedTickets: 45
};
