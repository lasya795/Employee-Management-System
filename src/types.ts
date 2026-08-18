export type AttendanceStatus = 'Present' | 'Absent' | 'Leave';
export type EmployeeStatus = 'Active' | 'On Leave' | 'Probation' | 'Inactive';
export type PerformanceRating = 'Excellent' | 'Very Good' | 'Good' | 'Average' | 'Needs Improvement';

export interface Employee {
  id: string; // EMP001, etc.
  name: string;
  department: string;
  designation: string;
  phone: string;
  email: string;
  basicSalary: number;
  status: EmployeeStatus;
  joinDate: string;
  employmentType: 'Full-Time' | 'Manager' | 'Probationary' | 'Contract';
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
  checkInTime?: string;
  checkOutTime?: string;
  remarks?: string;
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  month: string; // "August 2026", etc.
  basicSalary: number;
  totalWorkingDays: number;
  presentDays: number;
  absentDays: number;
  leaveDays: number;
  perDayRate: number;
  allowances: number;
  deductions: number; // calculated from absent days + penalty
  netSalary: number;
  status: 'Processed' | 'Pending' | 'Paid';
  processedDate: string;
}

export interface PerformanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  designation: string;
  period: string; // "Q3 2026" or "August 2026"
  productivityScore: number; // 0-100
  attendanceScore: number; // 0-100 (derived from attendance rate)
  qualityScore: number; // 0-100
  teamworkScore: number; // 0-100
  overallScore: number; // 0-100
  rating: PerformanceRating;
  evaluationDate: string;
  evaluatorComments?: string;
}

export interface SystemStats {
  totalEmployees: number;
  presentToday: number;
  absentToday: number;
  onLeaveToday: number;
  payrollProcessedCount: number;
  totalPayrollAmount: number;
  avgPerformanceScore: number;
}

export interface FileRecordInfo {
  id: string;
  filename: string;
  description: string;
  recordCount: number;
  sizeBytes: number;
  lastUpdated: string;
  cppStructName: string;
  storageMode: 'std::ios::binary | std::ios::in | std::ios::out' | 'CSV Sequential';
  status: 'Synced' | 'Writing' | 'Idle';
  sampleCppCode: string;
  rawPreview: string[];
}

export interface OOPConceptInfo {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  mappedModule: string;
  description: string;
  keyPrinciples: string[];
  cppSnippet: string;
  realWorldAnalogy: string;
}

export interface ActivityItem {
  id: string;
  type: 'attendance' | 'payroll' | 'performance' | 'employee';
  title: string;
  description: string;
  timestamp: string;
  severity?: 'success' | 'info' | 'warning' | 'default';
}

export interface ToastNotification {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  message: string;
  title?: string;
  duration?: number;
}

export type ReportType = 'employee' | 'attendance' | 'payroll' | 'performance';
