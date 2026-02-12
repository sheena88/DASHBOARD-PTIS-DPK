
import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Database, 
  ClipboardCheck, 
  BarChart3, 
  PlusCircle, 
  School as SchoolIcon, 
  LogOut,
  LogIn,
  Bell,
  Search,
  CheckCircle2,
  AlertCircle,
  Bot,
  FileSpreadsheet,
  Upload,
  Copy,
  Trash2,
  Loader2,
  X,
  Calendar,
  Tag,
  Info,
  Laptop,
  Monitor,
  Printer,
  Projector,
  Server,
  Router as RouterIcon,
  ShieldCheck,
  User,
  Mail,
  Phone,
  Briefcase,
  Hash,
  MapPin,
  Contact,
  Globe,
  Award,
  Zap
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import * as XLSX from 'xlsx';

import { 
  ViewState, 
  Equipment, 
  PMReport, 
  TechnicianKPI, 
  School,
  Technician
} from './types';
import { 
  ALL_TECHNICIANS,
  MOCK_SCHOOLS, 
  MOCK_EQUIPMENT, 
  MOCK_PM_REPORTS, 
  MOCK_KPI,
  ZONE_INFO
} from './constants';
import { getAIInsights, mapExcelData } from './services/geminiService';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [activeView, setActiveView] = useState<ViewState>('dashboard');
  const [currentUser, setCurrentUser] = useState<Technician>(ALL_TECHNICIANS[0]);
  const [equipmentList, setEquipmentList] = useState<Equipment[]>(MOCK_EQUIPMENT);
  const [pmReports, setPmReports] = useState<PMReport[]>(MOCK_PM_REPORTS);
  const [aiAnalysis, setAiAnalysis] = useState<string>('Menganalisis data...');
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [isProcessingExcel, setIsProcessingExcel] = useState(false);
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);

  // Form State for new PM Report
  const [newPm, setNewPm] = useState({
    schoolId: '',
    equipmentId: '',
    findings: '',
    status: 'Selesai' as const
  });

  // Import State
  const [pasteData, setPasteData] = useState('');
  const [importPreview, setImportPreview] = useState<Partial<Equipment>[]>([]);

  useEffect(() => {
    if (isLoggedIn) {
      fetchAIInsights();
      // Initialize PM form with first assigned school
      const firstSchool = MOCK_SCHOOLS.find(s => s.technicianId === currentUser.id);
      if (firstSchool) setNewPm(prev => ({ ...prev, schoolId: firstSchool.id }));
    }
  }, [isLoggedIn, currentUser]);

  const fetchAIInsights = async () => {
    setIsLoadingAI(true);
    const analysis = await getAIInsights(equipmentList, pmReports, MOCK_KPI);
    setAiAnalysis(analysis);
    setIsLoadingAI(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessingExcel(true);
    const reader = new FileReader();
    reader.onload = (evt) => {
      const bstr = evt.target?.result;
      const wb = XLSX.read(bstr, { type: 'binary' });
      const wsname = wb.SheetNames[0];
      const ws = wb.Sheets[wsname];
      const data = XLSX.utils.sheet_to_json(ws);
      
      mapExcelData(JSON.stringify(data), MOCK_SCHOOLS).then(mapped => {
        setImportPreview(mapped);
        setIsProcessingExcel(false);
      });
    };
    reader.readAsBinaryString(file);
  };

  const handlePasteImport = async () => {
    if (!pasteData.trim()) return;
    setIsProcessingExcel(true);
    const mapped = await mapExcelData(pasteData, MOCK_SCHOOLS);
    setImportPreview(mapped);
    setIsProcessingExcel(false);
  };

  const confirmImport = () => {
    const newItems = importPreview.map((item, idx) => ({
      ...item,
      id: `eq-import-${Date.now()}-${idx}`,
      status: (item.status || 'Aktif') as any,
      type: (item.type || 'PC') as any,
      schoolId: item.schoolId || MOCK_SCHOOLS[0].id,
      purchaseYear: item.purchaseYear || new Date().getFullYear(),
      name: item.name || 'Peralatan Tanpa Nama',
      serialNumber: item.serialNumber || `SN-${Math.random().toString(36).substr(2, 9)}`
    })) as Equipment[];

    setEquipmentList([...equipmentList, ...newItems]);
    setImportPreview([]);
    setPasteData('');
    setActiveView('masterlist');
  };

  const handleAddPM = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPm.equipmentId) {
        alert("Sila pilih peralatan");
        return;
    }
    const report: PMReport = {
      id: `pm-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      technicianId: currentUser.id,
      ...newPm
    } as PMReport;
    
    setPmReports([report, ...pmReports]);
    setActiveView('pm-reports');
    setNewPm({
      schoolId: MOCK_SCHOOLS.find(s => s.technicianId === currentUser.id)?.id || '',
      equipmentId: '',
      findings: '',
      status: 'Selesai'
    });
  };

  const pieData = useMemo(() => [
    { name: 'Aktif', value: equipmentList.filter(e => e.status === 'Aktif').length },
    { name: 'Rosak', value: equipmentList.filter(e => e.status === 'Rosak').length },
    { name: 'Pembaikan', value: equipmentList.filter(e => e.status === 'Dalam Pembaikan').length },
    { name: 'Lupus', value: equipmentList.filter(e => e.status === 'Lupus').length },
  ], [equipmentList]);

  const COLORS = ['#10b981', '#ef4444', '#f59e0b', '#64748b'];

  const getTypeIcon = (type: string) => {
    switch (type) {
        case 'Laptop': return <Laptop className="w-5 h-5" />;
        case 'PC': return <Monitor className="w-5 h-5" />;
        case 'Printer': return <Printer className="w-5 h-5" />;
        case 'Projector': return <Projector className="w-5 h-5" />;
        case 'Server': return <Server className="w-5 h-5" />;
        case 'Router': return <RouterIcon className="w-5 h-5" />;
        default: return <Database className="w-5 h-5" />;
    }
  };

  const renderDashboard = () => (
    <div className="space-y-6 animate-fadeIn">
      {/* Zone Overview Banner */}
      <div className="bg-slate-900 rounded-2xl p-6 text-white overflow-hidden relative border border-slate-800 shadow-xl">
        <div className="absolute right-0 top-0 p-8 opacity-10">
          <Globe size={160} />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h1 className="text-2xl font-extrabold tracking-tight">ZON {ZONE_INFO.nama}</h1>
            <p className="text-slate-400 text-sm flex items-center gap-2">
              <MapPin size={14} className="text-blue-500" /> Daerah: {ZONE_INFO.daerah} | Negeri: PERAK
            </p>
          </div>
          <div className="flex gap-4">
            <div className="bg-slate-800/50 px-4 py-2 rounded-xl border border-slate-700/50">
              <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-1">Sekolah</p>
              <p className="text-xl font-bold">{ZONE_INFO.jumlahSekolah}</p>
            </div>
            <div className="bg-slate-800/50 px-4 py-2 rounded-xl border border-slate-700/50">
              <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-1">Juruteknik</p>
              <p className="text-xl font-bold">{ZONE_INFO.jumlahJTK}</p>
            </div>
            <div className="bg-slate-800/50 px-4 py-2 rounded-xl border border-slate-700/50">
              <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-1">L : P</p>
              <p className="text-xl font-bold">{ZONE_INFO.pecahanJantina.lelaki} : {ZONE_INFO.pecahanJantina.perempuan}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Sekolah Seliaan" value={MOCK_SCHOOLS.filter(s => s.technicianId === currentUser.id).length} icon={<SchoolIcon className="text-blue-500" />} />
        <StatCard title="Aset Seliaan" value={equipmentList.filter(e => MOCK_SCHOOLS.find(s => s.id === e.schoolId)?.technicianId === currentUser.id).length || equipmentList.length} icon={<Database className="text-indigo-500" />} />
        <StatCard title="PM Selesai (Bulan Ini)" value={pmReports.filter(r => r.technicianId === currentUser.id).length} icon={<ClipboardCheck className="text-emerald-500" />} />
        <StatCard title="KPI Purata" value={`${MOCK_KPI.pmCompletionRate}%`} icon={<BarChart3 className="text-amber-500" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold mb-4 text-slate-800 flex items-center gap-2">
            <Bot className="w-5 h-5 text-blue-600" /> Analisis Pintar Gemini AI
          </h3>
          <div className="bg-blue-50/50 p-4 rounded-lg border border-blue-100 text-slate-700 leading-relaxed min-h-[150px]">
            {isLoadingAI ? (
              <div className="flex items-center justify-center h-24 gap-3 text-blue-600">
                <Loader2 className="animate-spin w-5 h-5" />
                Sila tunggu, AI sedang menganalisis...
              </div>
            ) : (
              <div className="whitespace-pre-line text-sm md:text-base">
                {aiAnalysis}
              </div>
            )}
            <button onClick={fetchAIInsights} className="mt-4 text-xs font-semibold text-blue-600 hover:underline">Segarkan Analisis</button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold mb-4 text-slate-800">Status Peralatan (Zon)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <RechartsTooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProfile = () => {
    const assignedSchools = MOCK_SCHOOLS.filter(s => s.technicianId === currentUser.id);
    
    return (
      <div className="max-w-5xl mx-auto space-y-8 animate-fadeIn pb-12">
        {/* Profile Card Header */}
        <div className="relative bg-white rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          {/* Header Graphic */}
          <div className="h-48 bg-gradient-to-br from-indigo-600 via-blue-700 to-indigo-900 relative">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white/10 to-transparent"></div>
            
            {/* User Badge */}
            <div className="absolute top-6 right-8 bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/30 flex items-center gap-2">
              <Award className="text-yellow-400" size={20} />
              <span className="text-white text-xs font-bold uppercase tracking-widest">{currentUser.role}</span>
            </div>
          </div>

          <div className="relative px-8 pb-10">
            {/* Avatar & Basic Info */}
            <div className="flex flex-col md:flex-row items-end gap-6 -mt-16 mb-10">
              <div className="relative">
                <div className="w-40 h-40 rounded-3xl bg-white p-2 shadow-2xl ring-8 ring-white/50 border border-slate-100">
                  <img 
                    src={`https://picsum.photos/seed/${currentUser.id}/400`} 
                    alt="profile" 
                    className="w-full h-full object-cover rounded-2xl" 
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-emerald-500 border-4 border-white rounded-full flex items-center justify-center text-white shadow-lg">
                  <Zap size={18} fill="currentColor" />
                </div>
              </div>
              <div className="flex-1 pb-2">
                <div className="flex flex-wrap items-center gap-3 mb-1">
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight">{currentUser.name}</h2>
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-[10px] font-black border border-blue-100 uppercase tracking-wider">{currentUser.grade}</span>
                </div>
                <p className="text-lg font-bold text-slate-500">{currentUser.position}</p>
                <div className="flex flex-wrap gap-4 mt-4">
                  <div className="flex items-center gap-2 text-slate-400 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                    <Globe size={14} className="text-blue-500" />
                    <span className="text-xs font-bold uppercase tracking-tighter">Zon {ZONE_INFO.nama}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                    <MapPin size={14} className="text-emerald-500" />
                    <span className="text-xs font-bold uppercase tracking-tighter">{ZONE_INFO.daerah}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Scorecard Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
               <ContactScorecard label="E-mel Rasmi" value={currentUser.email} icon={<Mail className="text-blue-600" />} />
               <ContactScorecard label="No. Telefon" value={currentUser.phone} icon={<Phone className="text-emerald-600" />} />
               <ContactScorecard label="Nombor Fail" value={currentUser.fileNo} icon={<Hash className="text-amber-600" />} />
               <ContactScorecard label="Jawatan & Gred" value={`${currentUser.grade}`} icon={<Briefcase className="text-purple-600" />} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Assigned Schools Section */}
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h3 className="text-xl font-black text-slate-800 flex items-center gap-3">
                    <div className="p-2 bg-emerald-100 text-emerald-700 rounded-xl"><SchoolIcon size={24} /></div>
                    Sekolah Seliaan Rasmi
                  </h3>
                  <span className="bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-full text-xs font-black border border-emerald-100">
                    {assignedSchools.length} SEKOLAH
                  </span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {assignedSchools.map((school, idx) => (
                    <div key={school.id} className="group relative bg-slate-50/50 hover:bg-white border border-slate-100 hover:border-emerald-200 p-5 rounded-3xl transition-all duration-300 hover:shadow-xl hover:shadow-emerald-100/50 flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm border border-slate-100 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-500">
                        <MapPin size={24} />
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1 group-hover:text-emerald-500 transition-colors">Unit {idx + 1}</p>
                        <h4 className="text-sm font-black text-slate-800 leading-tight group-hover:text-emerald-700 transition-colors">{school.name}</h4>
                        <div className="flex items-center gap-1.5 mt-2">
                           <Tag size={10} className="text-slate-300" />
                           <span className="text-[10px] font-mono font-bold text-slate-400 bg-white border border-slate-100 px-2 py-0.5 rounded-md">{school.code}</span>
                        </div>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                         <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600"><Info size={14} /></div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-amber-50 border border-amber-100 p-6 rounded-3xl flex items-start gap-4">
                   <div className="p-2 bg-amber-100 text-amber-600 rounded-xl"><AlertCircle size={24} /></div>
                   <div>
                      <h4 className="font-black text-amber-900 text-sm">Peringatan Penyelenggaraan</h4>
                      <p className="text-xs text-amber-700 mt-1 font-medium leading-relaxed">Sila pastikan data aset bagi keempat-empat sekolah seliaan di atas dikemas kini sekurang-kurangnya sekali sebulan dalam Masterlist MyICT.</p>
                   </div>
                </div>
              </div>

              {/* Performance Scorecard Summary */}
              <div className="space-y-6">
                <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl shadow-indigo-900/20">
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl"></div>
                  <div className="relative z-10">
                    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-blue-400 mb-8">Prestasi Semasa</h3>
                    
                    <div className="space-y-8">
                       <ProfileKPIBar label="Penyelesaian PM" value={MOCK_KPI.pmCompletionRate} color="bg-emerald-400" />
                       <ProfileKPIBar label="Uptime Peralatan" value={MOCK_KPI.uptimeRate} color="bg-blue-400" />
                       <ProfileKPIBar label="Responsif" value={MOCK_KPI.responseRate} color="bg-amber-400" />
                    </div>

                    <div className="mt-12 pt-8 border-t border-white/10 flex items-center justify-between">
                       <div>
                          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Jumlah Tiket Selesai</p>
                          <p className="text-3xl font-black text-white">{MOCK_KPI.resolvedTickets}</p>
                       </div>
                       <button className="p-4 bg-white/10 hover:bg-white text-white hover:text-slate-900 rounded-2xl transition-all shadow-lg">
                          <BarChart3 size={24} />
                       </button>
                    </div>
                  </div>
                </div>

                <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-3xl">
                   <h4 className="text-sm font-black text-indigo-900 mb-2">Penyelia Zon</h4>
                   <p className="text-xs text-indigo-700 leading-relaxed font-medium italic">"Semua juruteknik di bawah seliaan Zon {ZONE_INFO.nama} bertanggungjawab ke atas kualiti data ICT di sekolah masing-masing."</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ContactScorecard: React.FC<{ label: string; value: string; icon: React.ReactNode }> = ({ label, value, icon }) => (
    <div className="group bg-slate-50/50 hover:bg-white border border-slate-100 hover:border-blue-100 p-5 rounded-3xl transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/5">
      <div className="flex items-center gap-3 mb-3">
         <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100 group-hover:scale-110 transition-transform duration-500">
            {icon}
         </div>
         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</span>
      </div>
      <p className="text-sm font-black text-slate-800 truncate leading-none pt-1">{value}</p>
    </div>
  );

  const ProfileKPIBar: React.FC<{ label: string; value: number; color: string }> = ({ label, value, color }) => (
    <div>
      <div className="flex justify-between items-end mb-2">
         <span className="text-xs font-bold text-slate-300">{label}</span>
         <span className="text-sm font-black text-white">{value}%</span>
      </div>
      <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
         <div className={`h-full ${color} rounded-full transition-all duration-1000 ease-out`} style={{ width: `${value}%` }}></div>
      </div>
    </div>
  );

  const ProfileDetail: React.FC<{ label: string; value: string; icon: React.ReactNode }> = ({ label, value, icon }) => (
    <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
        {icon} {label}
      </p>
      <p className="text-sm font-bold text-slate-800 break-words">{value}</p>
    </div>
  );

  const renderMasterlist = () => (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden animate-fadeIn">
      <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h2 className="text-xl font-bold text-slate-800">Senarai Induk Peralatan ICT</h2>
            <p className="text-xs text-slate-500">Klik pada baris untuk butiran lanjut</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setActiveView('import')}
            className="flex items-center gap-2 bg-emerald-50 text-emerald-700 border border-emerald-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-100 transition-colors"
          >
            <FileSpreadsheet size={18} /> Import Excel
          </button>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input type="text" placeholder="Cari SN atau Nama..." className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-64" />
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-600 text-sm uppercase font-semibold">
            <tr>
              <th className="px-6 py-4">Peralatan</th>
              <th className="px-6 py-4">No. Siri</th>
              <th className="px-6 py-4">Sekolah</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Tindakan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {equipmentList.map(eq => (
              <tr 
                key={eq.id} 
                className="hover:bg-slate-50 transition-colors cursor-pointer group"
                onClick={() => setSelectedEquipment(eq)}
              >
                <td className="px-6 py-4 font-medium text-slate-800">{eq.name}</td>
                <td className="px-6 py-4 text-slate-600 font-mono text-xs">{eq.serialNumber}</td>
                <td className="px-6 py-4 text-slate-600">{MOCK_SCHOOLS.find(s => s.id === eq.schoolId)?.name}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    eq.status === 'Aktif' ? 'bg-emerald-100 text-emerald-700' :
                    eq.status === 'Rosak' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {eq.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 group-hover:text-blue-600 transition-colors">
                        <Info size={16} />
                    </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderImport = () => (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-2 flex items-center gap-2">
          <FileSpreadsheet className="text-emerald-600" /> Import Inventori ICT
        </h2>
        <p className="text-slate-500 mb-8">Pilih fail Excel atau tampal data teks untuk dipetakan secara automatik menggunakan AI.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
              <Upload size={16} /> Muat Naik Fail
            </h3>
            <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center hover:border-blue-400 transition-colors cursor-pointer relative group">
              <input 
                type="file" 
                accept=".xlsx, .xls" 
                onChange={handleFileUpload}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <div className="flex flex-col items-center gap-2">
                <FileSpreadsheet size={48} className="text-slate-300 group-hover:text-blue-500 transition-colors" />
                <p className="text-sm font-medium text-slate-600">Klik atau seret fail Excel di sini</p>
                <p className="text-[10px] text-slate-400">Format yang disokong: .xlsx, .xls</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
              <Copy size={16} /> Tampal Data Teks
            </h3>
            <textarea 
              value={pasteData}
              onChange={(e) => setPasteData(e.target.value)}
              placeholder="Tampal senarai peralatan atau data jadual di sini..."
              className="w-full h-40 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none focus:bg-white transition-all text-sm font-mono"
            />
            <button 
              onClick={handlePasteImport}
              disabled={isProcessingExcel || !pasteData.trim()}
              className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isProcessingExcel ? <Loader2 className="animate-spin" size={18} /> : <Bot size={18} />}
              Mula Pemetaan AI
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPMReports = () => (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">Rekod Penyelenggaraan Pencegahan (PM)</h2>
        <button onClick={() => setActiveView('input')} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2 shadow-sm transition-all"><PlusCircle size={18} /> Daftar PM Baru</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {pmReports.map(report => (
          <div key={report.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-3">
              <div className="p-2 bg-blue-50 rounded-lg"><ClipboardCheck className="text-blue-600 w-5 h-5" /></div>
              <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-md ${report.status === 'Selesai' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>{report.status}</span>
            </div>
            <p className="text-xs text-slate-500 font-medium">{report.date}</p>
            <h4 className="font-bold text-slate-800 mt-1">{MOCK_SCHOOLS.find(s => s.id === report.schoolId)?.name}</h4>
            <p className="text-xs text-slate-400 mb-2">{ALL_TECHNICIANS.find(t => t.id === report.technicianId)?.name}</p>
            <p className="text-sm text-slate-600 mt-2 line-clamp-2 italic">"{report.findings}"</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderKPI = () => (
    <div className="space-y-6 animate-fadeIn">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold text-slate-800 mb-6">Prestasi KPI Juruteknik</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <KPICard title="Kadar Penyiapan PM" percentage={MOCK_KPI.pmCompletionRate} color="#10b981" />
                <KPICard title="Masa Aktif Peralatan" percentage={MOCK_KPI.uptimeRate} color="#3b82f6" />
                <KPICard title="Kadar Respons" percentage={MOCK_KPI.responseRate} color="#f59e0b" />
            </div>
        </div>
    </div>
  );

  const renderInputForm = () => (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-slate-100 p-8 animate-fadeIn">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Input Penyelenggaraan Online</h2>
        <form onSubmit={handleAddPM} className="space-y-6 mt-8">
            <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Pilih Sekolah Seliaan</label>
                <select value={newPm.schoolId} onChange={(e) => setNewPm({...newPm, schoolId: e.target.value})} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
                    <option value="">-- Sila Pilih Sekolah --</option>
                    {MOCK_SCHOOLS.filter(s => s.technicianId === currentUser.id).map(s => <option key={s.id} value={s.id}>{s.name} ({s.code})</option>)}
                </select>
            </div>
            <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Peralatan Terlibat</label>
                <select value={newPm.equipmentId} onChange={(e) => setNewPm({...newPm, equipmentId: e.target.value})} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
                    <option value="">-- Sila Pilih Aset --</option>
                    {equipmentList.filter(e => e.schoolId === newPm.schoolId).map(e => <option key={e.id} value={e.id}>{e.name} ({e.serialNumber})</option>)}
                </select>
            </div>
            <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Penemuan / Catatan</label>
                <textarea value={newPm.findings} onChange={(e) => setNewPm({...newPm, findings: e.target.value})} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none h-32" />
            </div>
            <div className="pt-4 flex gap-4">
                <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-lg">Hantar Laporan</button>
            </div>
        </form>
    </div>
  );

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden animate-fadeIn border border-slate-100">
          <div className="p-8 space-y-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 text-blue-600 rounded-2xl mb-4 shadow-inner">
                <ShieldCheck size={40} />
              </div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Selamat Kembali</h1>
              <p className="text-slate-500 mt-2">Sila log masuk ke portal MyICT anda</p>
            </div>
            
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); }}>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">ID Pengguna</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    defaultValue="tech-001"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none focus:bg-white transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Kata Laluan</label>
                <input 
                  type="password" 
                  defaultValue="password"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none focus:bg-white transition-all"
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-500/30 transition-all transform active:scale-[0.98]"
              >
                Log Masuk Sekarang
              </button>
            </form>

            <div className="text-center pt-4 border-t border-slate-50">
              <p className="text-xs text-slate-400">Hubungi pentadbir jika anda terlupa maklumat akaun</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="w-64 bg-slate-900 text-white flex-shrink-0 hidden lg:flex flex-col sticky top-0 h-screen">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-xl shadow-lg">M</div>
          <h1 className="font-bold text-lg leading-tight">MyICT</h1>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <NavItem active={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} icon={<LayoutDashboard size={20} />} label="Halaman Utama" />
          <NavItem active={activeView === 'masterlist' || activeView === 'import'} onClick={() => setActiveView('masterlist')} icon={<Database size={20} />} label="Senarai Induk ICT" />
          <NavItem active={activeView === 'pm-reports'} onClick={() => setActiveView('pm-reports')} icon={<ClipboardCheck size={20} />} label="Laporan PM" />
          <NavItem active={activeView === 'kpi'} onClick={() => setActiveView('kpi')} icon={<BarChart3 size={20} />} label="KPI Juruteknik" />
          <NavItem active={activeView === 'profile'} onClick={() => setActiveView('profile')} icon={<User size={20} />} label="Profil Saya" />
          <div className="pt-4 mt-4 border-t border-slate-800">
            <NavItem active={activeView === 'input'} onClick={() => setActiveView('input')} icon={<PlusCircle size={20} />} label="Input Data Online" />
          </div>
        </nav>
        
        {/* Simulation: Technician Switcher */}
        <div className="px-4 py-2">
            <p className="text-[8px] uppercase font-bold text-slate-500 mb-2 px-2 tracking-widest">Simulasi Pengguna</p>
            <select 
              value={currentUser.id}
              onChange={(e) => setCurrentUser(ALL_TECHNICIANS.find(t => t.id === e.target.value) || ALL_TECHNICIANS[0])}
              className="w-full bg-slate-800 text-[10px] text-slate-300 px-3 py-2 rounded-lg border border-slate-700 outline-none focus:ring-1 focus:ring-blue-500 font-bold"
            >
                {ALL_TECHNICIANS.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
        </div>

        <div className="p-4 bg-slate-800/50 m-4 rounded-xl border border-white/5">
           <div className="flex items-center gap-3 mb-3 cursor-pointer group" onClick={() => setActiveView('profile')}>
             <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center overflow-hidden ring-2 ring-slate-600 group-hover:ring-blue-500 transition-all">
                <img src={`https://picsum.photos/seed/${currentUser.id}/100`} alt="tech" />
             </div>
             <div className="overflow-hidden">
                <p className="text-[10px] font-black truncate text-white group-hover:text-blue-400 transition-colors uppercase tracking-tight">{currentUser.name}</p>
                <p className="text-[9px] text-slate-400 truncate font-bold">{currentUser.grade}</p>
             </div>
           </div>
           <button 
            onClick={() => setIsLoggedIn(false)}
            className="w-full flex items-center justify-center gap-2 py-2 text-[10px] font-bold text-red-400 hover:text-white hover:bg-red-500/20 rounded-lg transition-all border border-red-500/20"
           >
              <LogOut size={12} /> Log Keluar
           </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto relative">
        <header className="bg-white border-b border-slate-100 p-4 sticky top-0 z-10 flex items-center justify-between shadow-sm">
          <h2 className="text-lg font-black text-slate-800 tracking-tight uppercase">{activeView === 'masterlist' ? 'Inventori Peralatan' : activeView === 'profile' ? 'Profil Juruteknik' : activeView.replace('-', ' ')}</h2>
          <div className="flex items-center gap-4">
             <div className="relative p-2 hover:bg-slate-50 rounded-full cursor-pointer transition-colors"><Bell size={20} className="text-slate-600" /></div>
             <div className="w-px h-6 bg-slate-200 mx-1"></div>
             
             <div className="flex items-center gap-3">
                <div className="hidden sm:block text-right cursor-pointer" onClick={() => setActiveView('profile')}>
                    <p className="text-xs font-black text-slate-800 leading-none mb-1 uppercase tracking-tight">{currentUser.name}</p>
                    <p className="text-[9px] text-slate-400 leading-none font-bold uppercase">{currentUser.position}</p>
                </div>
                <button 
                  onClick={() => setIsLoggedIn(false)}
                  className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 hover:bg-red-50 text-slate-600 hover:text-red-600 rounded-lg text-xs font-bold transition-all border border-slate-200 hover:border-red-200"
                >
                  <LogOut size={14} /> <span className="hidden md:inline">Log Keluar</span>
                </button>
             </div>
          </div>
        </header>

        <div className="p-4 md:p-8 max-w-7xl mx-auto pb-24 lg:pb-8">
          {activeView === 'dashboard' && renderDashboard()}
          {activeView === 'masterlist' && renderMasterlist()}
          {activeView === 'import' && renderImport()}
          {activeView === 'pm-reports' && renderPMReports()}
          {activeView === 'kpi' && renderKPI()}
          {activeView === 'input' && renderInputForm()}
          {activeView === 'profile' && renderProfile()}
        </div>

        {/* Equipment Detail Modal */}
        {selectedEquipment && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
                <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden">
                    <div className="relative h-32 bg-gradient-to-br from-blue-600 to-indigo-700 p-6 flex items-end">
                        <button 
                            onClick={() => setSelectedEquipment(null)}
                            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
                        >
                            <X size={20} />
                        </button>
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-white rounded-xl shadow-lg flex items-center justify-center text-blue-600">
                                {getTypeIcon(selectedEquipment.type)}
                            </div>
                            <div className="text-white">
                                <h3 className="text-xl font-bold">{selectedEquipment.name}</h3>
                                <p className="text-blue-100 text-sm font-mono">{selectedEquipment.serialNumber}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="p-6 space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1 flex items-center gap-1">
                                    <Tag size={12} /> Kategori
                                </p>
                                <p className="text-sm font-semibold text-slate-800">{selectedEquipment.type}</p>
                            </div>
                            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1 flex items-center gap-1">
                                    <CheckCircle2 size={12} /> Status
                                </p>
                                <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                    selectedEquipment.status === 'Aktif' ? 'bg-emerald-100 text-emerald-700' :
                                    selectedEquipment.status === 'Rosak' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                                }`}>
                                    {selectedEquipment.status}
                                </span>
                            </div>
                        </div>

                        <div className="pt-2">
                            <button 
                                onClick={() => {
                                    setNewPm({...newPm, equipmentId: selectedEquipment.id, schoolId: selectedEquipment.schoolId});
                                    setSelectedEquipment(null);
                                    setActiveView('input');
                                }}
                                className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-lg"
                            >
                                <PlusCircle size={18} /> Daftar Penyelenggaraan (PM)
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* Mobile Navigation */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-2 py-3 flex justify-around items-center z-50 shadow-lg">
            <MobileNavItem active={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} icon={<LayoutDashboard size={20} />} label="Utama" />
            <MobileNavItem active={activeView === 'masterlist'} onClick={() => setActiveView('masterlist')} icon={<Database size={20} />} label="Induk" />
            <MobileNavItem active={activeView === 'pm-reports'} onClick={() => setActiveView('pm-reports')} icon={<ClipboardCheck size={20} />} label="PM" />
            <MobileNavItem active={activeView === 'profile'} onClick={() => setActiveView('profile')} icon={<User size={20} />} label="Profil" />
            <MobileNavItem active={activeView === 'input'} onClick={() => setActiveView('input')} icon={<PlusCircle size={20} />} label="Daftar" />
        </nav>
      </main>
    </div>
  );
};

// Sub-components
const NavItem: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-black transition-all uppercase tracking-tight ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>{icon}{label}</button>
);

const MobileNavItem: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button onClick={onClick} className={`flex flex-col items-center gap-1 transition-colors ${active ? 'text-blue-600' : 'text-slate-400'}`}>{icon}<span className="text-[10px] font-black uppercase tracking-tighter">{label}</span></button>
);

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
  <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between hover:shadow-xl transition-all duration-300">
    <div><p className="text-xs font-black text-slate-400 mb-1 uppercase tracking-widest">{title}</p><p className="text-3xl font-black text-slate-900 tracking-tighter">{value}</p></div>
    <div className="p-4 bg-slate-50 rounded-2xl">{icon}</div>
  </div>
);

const KPICard: React.FC<{ title: string; percentage: number; color: string }> = ({ title, percentage, color }) => (
    <div className="flex flex-col items-center text-center">
        <div className="relative w-32 h-32 mb-4 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="56" fill="transparent" stroke="#f1f5f9" strokeWidth="8" />
                <circle cx="64" cy="64" r="56" fill="transparent" stroke={color} strokeWidth="8" strokeDasharray={351.85} strokeDashoffset={351.85 * (1 - percentage / 100)} strokeLinecap="round" className="transition-all duration-1000 ease-out" />
            </svg>
            <span className="absolute text-2xl font-black text-slate-800">{percentage}%</span>
        </div>
        <p className="text-xs font-black text-slate-700 uppercase tracking-widest">{title}</p>
    </div>
);

export default App;
