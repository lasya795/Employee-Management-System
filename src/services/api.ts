import {
  Employee,
  AttendanceRecord,
  PayrollRecord,
  PerformanceRecord,
  SystemStats,
  FileRecordInfo,
  ActivityItem,
  AttendanceStatus,
  PerformanceRating,
} from '../types';
import {
  INITIAL_EMPLOYEES,
  INITIAL_ATTENDANCE,
  INITIAL_PAYROLL,
  INITIAL_PERFORMANCE,
  INITIAL_FILE_RECORDS,
  INITIAL_ACTIVITIES,
  calculateEmployeePayroll,
  calculateRating,
} from '../data/mockData';

// In-memory simulation state that acts as the mock C++ backend server
let employeesState: Employee[] = [...INITIAL_EMPLOYEES];
let attendanceState: AttendanceRecord[] = [...INITIAL_ATTENDANCE];
let payrollState: PayrollRecord[] = [...INITIAL_PAYROLL];
let performanceState: PerformanceRecord[] = [...INITIAL_PERFORMANCE];
let fileRecordsState: FileRecordInfo[] = [...INITIAL_FILE_RECORDS];
let activitiesState: ActivityItem[] = [...INITIAL_ACTIVITIES];

const delay = (ms = 180): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * ============================================================================
 * C++ OOP BACKEND SIMULATION API SERVICE LAYER
 * ============================================================================
 * These typed methods reflect the REST/Socket API contracts interfacing with
 * the C++ Employee Management Backend executable.
 */

export const apiService = {
  // ---------------- EMPLOYEES ----------------
  async getEmployees(): Promise<Employee[]> {
    await delay();
    return [...employeesState];
  },

  async getEmployeeById(id: string): Promise<Employee | null> {
    await delay(100);
    return employeesState.find((e) => e.id === id) || null;
  },

  async addEmployee(newEmployee: Omit<Employee, 'id'> & { id?: string }): Promise<Employee> {
    await delay();
    const id = newEmployee.id || `EMP00${employeesState.length + 1}`;
    const employee: Employee = {
      ...newEmployee,
      id,
      status: newEmployee.status || 'Active',
      joinDate: newEmployee.joinDate || new Date().toISOString().split('T')[0],
      employmentType: newEmployee.employmentType || 'Full-Time',
    };
    employeesState.push(employee);

    // Update File Record status (simulating binary file write)
    const empFile = fileRecordsState.find((f) => f.id === 'file-emp');
    if (empFile) {
      empFile.recordCount = employeesState.length;
      empFile.sizeBytes += 512;
      empFile.lastUpdated = new Date().toLocaleString();
    }

    // Add activity
    activitiesState.unshift({
      id: `act-${Date.now()}`,
      type: 'employee',
      title: 'New Employee Registered',
      description: `Added ${employee.name} (${employee.id}) to ${employee.department} department.`,
      timestamp: 'Just now',
      severity: 'success',
    });

    return employee;
  },

  async updateEmployee(id: string, updates: Partial<Employee>): Promise<Employee> {
    await delay();
    const index = employeesState.findIndex((e) => e.id === id);
    if (index === -1) throw new Error(`Employee with ID ${id} not found.`);
    
    employeesState[index] = { ...employeesState[index], ...updates };

    // Update corresponding names in attendance & payroll if name changed
    if (updates.name) {
      attendanceState.forEach((a) => {
        if (a.employeeId === id) a.employeeName = updates.name!;
      });
      payrollState.forEach((p) => {
        if (p.employeeId === id) p.employeeName = updates.name!;
      });
      performanceState.forEach((pf) => {
        if (pf.employeeId === id) pf.employeeName = updates.name!;
      });
    }

    activitiesState.unshift({
      id: `act-${Date.now()}`,
      type: 'employee',
      title: 'Employee Profile Updated',
      description: `Updated record for ${employeesState[index].name} (${id}).`,
      timestamp: 'Just now',
      severity: 'info',
    });

    return employeesState[index];
  },

  async deleteEmployee(id: string): Promise<boolean> {
    await delay();
    const emp = employeesState.find((e) => e.id === id);
    if (!emp) return false;

    employeesState = employeesState.filter((e) => e.id !== id);
    
    // Update file record count
    const empFile = fileRecordsState.find((f) => f.id === 'file-emp');
    if (empFile) {
      empFile.recordCount = employeesState.length;
      empFile.lastUpdated = new Date().toLocaleString();
    }

    activitiesState.unshift({
      id: `act-${Date.now()}`,
      type: 'employee',
      title: 'Employee Deleted',
      description: `Removed ${emp.name} (${id}) from active C++ records.`,
      timestamp: 'Just now',
      severity: 'warning',
    });

    return true;
  },

  // ---------------- ATTENDANCE ----------------
  async getAttendance(filters?: { date?: string; employeeId?: string; status?: AttendanceStatus }): Promise<AttendanceRecord[]> {
    await delay();
    let records = [...attendanceState];
    if (filters?.date) {
      records = records.filter((r) => r.date === filters.date);
    }
    if (filters?.employeeId) {
      records = records.filter((r) => r.employeeId === filters.employeeId);
    }
    if (filters?.status) {
      records = records.filter((r) => r.status === filters.status);
    }
    return records.sort((a, b) => b.date.localeCompare(a.date));
  },

  async markAttendance(record: {
    employeeId: string;
    date: string;
    status: AttendanceStatus;
    checkInTime?: string;
    checkOutTime?: string;
    remarks?: string;
  }): Promise<AttendanceRecord> {
    await delay();
    const emp = employeesState.find((e) => e.id === record.employeeId);
    if (!emp) throw new Error('Employee not found');

    const existingIndex = attendanceState.findIndex(
      (a) => a.employeeId === record.employeeId && a.date === record.date
    );

    const nowFormattedTime =
      record.checkInTime || (record.status === 'Present' ? '09:00 AM' : undefined);
    const nowCheckOut =
      record.checkOutTime || (record.status === 'Present' ? '05:30 PM' : undefined);

    let savedRecord: AttendanceRecord;

    if (existingIndex >= 0) {
      savedRecord = {
        ...attendanceState[existingIndex],
        status: record.status,
        checkInTime: nowFormattedTime,
        checkOutTime: nowCheckOut,
        remarks: record.remarks || attendanceState[existingIndex].remarks,
      };
      attendanceState[existingIndex] = savedRecord;
    } else {
      savedRecord = {
        id: `ATT-${record.employeeId}-${record.date.replace(/-/g, '')}`,
        employeeId: record.employeeId,
        employeeName: emp.name,
        department: emp.department,
        date: record.date,
        status: record.status,
        checkInTime: nowFormattedTime,
        checkOutTime: nowCheckOut,
        remarks: record.remarks || `${record.status} recorded`,
      };
      attendanceState.push(savedRecord);
    }

    // Sync File Records
    const attFile = fileRecordsState.find((f) => f.id === 'file-att');
    if (attFile) {
      attFile.recordCount = attendanceState.length;
      attFile.sizeBytes += 80;
      attFile.lastUpdated = new Date().toLocaleString();
    }

    activitiesState.unshift({
      id: `act-${Date.now()}`,
      type: 'attendance',
      title: 'Attendance Marked',
      description: `${emp.name} marked ${record.status} on ${record.date}.`,
      timestamp: 'Just now',
      severity: record.status === 'Present' ? 'success' : record.status === 'Leave' ? 'warning' : 'info',
    });

    return savedRecord;
  },

  // ---------------- PAYROLL ----------------
  async getPayrollRecords(month?: string): Promise<PayrollRecord[]> {
    await delay();
    if (month) {
      return payrollState.filter((p) => p.month.toLowerCase() === month.toLowerCase());
    }
    return [...payrollState];
  },

  /**
   * Directly derive working/present/absent/leave days from Attendance state
   * strictly adhering to the prompt instruction!
   */
  async calculateEmployeePayrollFromAttendance(
    employeeId: string,
    month = 'August 2026',
    totalWorkingDays = 22
  ): Promise<PayrollRecord> {
    await delay(150);
    const emp = employeesState.find((e) => e.id === employeeId);
    if (!emp) throw new Error('Employee not found for payroll calculation');

    return calculateEmployeePayroll(emp, attendanceState, month, totalWorkingDays);
  },

  async savePayrollRecord(record: PayrollRecord): Promise<PayrollRecord> {
    await delay();
    const existingIndex = payrollState.findIndex(
      (p) => p.employeeId === record.employeeId && p.month === record.month
    );

    if (existingIndex >= 0) {
      payrollState[existingIndex] = { ...record, status: 'Processed', processedDate: new Date().toISOString().split('T')[0] };
    } else {
      payrollState.push({ ...record, status: 'Processed', processedDate: new Date().toISOString().split('T')[0] });
    }

    // Sync File Record
    const payFile = fileRecordsState.find((f) => f.id === 'file-pay');
    if (payFile) {
      payFile.recordCount = payrollState.length;
      payFile.sizeBytes += 384;
      payFile.lastUpdated = new Date().toLocaleString();
    }

    activitiesState.unshift({
      id: `act-${Date.now()}`,
      type: 'payroll',
      title: 'Payroll Generated & Saved',
      description: `Finalized payout of $${record.netSalary.toLocaleString()} for ${record.employeeName}.`,
      timestamp: 'Just now',
      severity: 'success',
    });

    return record;
  },

  // ---------------- PERFORMANCE ----------------
  async getPerformanceRecords(): Promise<PerformanceRecord[]> {
    await delay();
    return [...performanceState];
  },

  async savePerformanceEvaluation(record: {
    employeeId: string;
    productivityScore: number;
    attendanceScore: number;
    qualityScore: number;
    teamworkScore: number;
    evaluatorComments?: string;
    period?: string;
  }): Promise<PerformanceRecord> {
    await delay();
    const emp = employeesState.find((e) => e.id === record.employeeId);
    if (!emp) throw new Error('Employee not found');

    const overallScore = Number(
      (
        record.productivityScore * 0.35 +
        record.attendanceScore * 0.25 +
        record.qualityScore * 0.25 +
        record.teamworkScore * 0.15
      ).toFixed(1)
    );

    const rating: PerformanceRating = calculateRating(overallScore);

    const newRecord: PerformanceRecord = {
      id: `PERF-${record.employeeId}`,
      employeeId: record.employeeId,
      employeeName: emp.name,
      department: emp.department,
      designation: emp.designation,
      period: record.period || 'Q3 2026 (Aug Evaluation)',
      productivityScore: record.productivityScore,
      attendanceScore: record.attendanceScore,
      qualityScore: record.qualityScore,
      teamworkScore: record.teamworkScore,
      overallScore,
      rating,
      evaluationDate: new Date().toISOString().split('T')[0],
      evaluatorComments: record.evaluatorComments || 'Performance evaluation finalized via C++ engine.',
    };

    const existingIndex = performanceState.findIndex((p) => p.employeeId === record.employeeId);
    if (existingIndex >= 0) {
      performanceState[existingIndex] = newRecord;
    } else {
      performanceState.push(newRecord);
    }

    // Sync File Record
    const perfFile = fileRecordsState.find((f) => f.id === 'file-perf');
    if (perfFile) {
      perfFile.recordCount = performanceState.length;
      perfFile.sizeBytes += 256;
      perfFile.lastUpdated = new Date().toLocaleString();
    }

    activitiesState.unshift({
      id: `act-${Date.now()}`,
      type: 'performance',
      title: 'Performance Evaluated',
      description: `${emp.name} received an overall score of ${overallScore}% (${rating}).`,
      timestamp: 'Just now',
      severity: 'success',
    });

    return newRecord;
  },

  // ---------------- FILE RECORDS & AUDIT ----------------
  async getFileRecords(): Promise<FileRecordInfo[]> {
    await delay(100);
    return [...fileRecordsState];
  },

  async getRecentActivities(): Promise<ActivityItem[]> {
    await delay(100);
    return [...activitiesState];
  },

  // ---------------- SYSTEM STATS ----------------
  async getSystemStats(): Promise<SystemStats> {
    await delay(100);
    const today = '2026-08-18';
    const todayAttendance = attendanceState.filter((a) => a.date === today);

    const presentToday = todayAttendance.filter((a) => a.status === 'Present').length;
    const absentToday = todayAttendance.filter((a) => a.status === 'Absent').length;
    const onLeaveToday = todayAttendance.filter((a) => a.status === 'Leave').length;

    const totalPayrollAmount = payrollState.reduce((sum, p) => sum + p.netSalary, 0);
    const avgPerformanceScore =
      performanceState.length > 0
        ? Number(
            (
              performanceState.reduce((sum, p) => sum + p.overallScore, 0) /
              performanceState.length
            ).toFixed(1)
          )
        : 0;

    return {
      totalEmployees: employeesState.length,
      presentToday,
      absentToday,
      onLeaveToday,
      payrollProcessedCount: payrollState.length,
      totalPayrollAmount,
      avgPerformanceScore,
    };
  },

  // ---------------- RESET / DEMO HELPER ----------------
  async resetDemoData(): Promise<void> {
    await delay(200);
    employeesState = [...INITIAL_EMPLOYEES];
    attendanceState = [...INITIAL_ATTENDANCE];
    payrollState = [...INITIAL_PAYROLL];
    performanceState = [...INITIAL_PERFORMANCE];
    fileRecordsState = [...INITIAL_FILE_RECORDS];
    activitiesState = [...INITIAL_ACTIVITIES];
  },
};
