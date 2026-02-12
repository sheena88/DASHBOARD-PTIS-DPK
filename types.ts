
export type School = {
  id: string;
  name: string;
  code: string;
  technicianId: string;
};

export type Equipment = {
  id: string;
  serialNumber: string;
  name: string;
  type: 'Laptop' | 'PC' | 'Printer' | 'Projector' | 'Server' | 'Router';
  schoolId: string;
  status: 'Aktif' | 'Rosak' | 'Dalam Pembaikan' | 'Lupus';
  purchaseYear: number;
};

export type PMReport = {
  id: string;
  date: string;
  schoolId: string;
  equipmentId: string;
  technicianId: string;
  findings: string;
  status: 'Selesai' | 'Memerlukan Tindakan';
};

export type TechnicianKPI = {
  technicianId: string;
  pmCompletionRate: number; // Percentage
  uptimeRate: number; // Percentage
  responseRate: number; // Percentage
  resolvedTickets: number;
};

export type Technician = {
  id: string;
  name: string;
  position: string;
  fileNo: string;
  grade: string;
  email: string;
  phone: string;
  role: string;
};

export type ViewState = 'dashboard' | 'masterlist' | 'pm-reports' | 'kpi' | 'input' | 'import' | 'profile';
