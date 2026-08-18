import {
  Employee,
  AttendanceRecord,
  PayrollRecord,
  PerformanceRecord,
  FileRecordInfo,
  OOPConceptInfo,
  ActivityItem,
  PerformanceRating,
} from '../types';

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 'EMP001',
    name: 'Arun Kumar',
    department: 'IT',
    designation: 'Software Developer',
    phone: '+91 98450 12345',
    email: 'arun.kumar@company.org',
    basicSalary: 65000,
    status: 'Active',
    joinDate: '2024-03-15',
    employmentType: 'Full-Time',
  },
  {
    id: 'EMP002',
    name: 'Priya Sharma',
    department: 'HR',
    designation: 'HR Executive',
    phone: '+91 98765 43210',
    email: 'priya.sharma@company.org',
    basicSalary: 52000,
    status: 'Active',
    joinDate: '2024-06-01',
    employmentType: 'Full-Time',
  },
  {
    id: 'EMP003',
    name: 'Rahul Singh',
    department: 'Finance',
    designation: 'Accountant',
    phone: '+91 91234 56789',
    email: 'rahul.singh@company.org',
    basicSalary: 58000,
    status: 'Active',
    joinDate: '2023-11-10',
    employmentType: 'Full-Time',
  },
  {
    id: 'EMP004',
    name: 'Sneha Reddy',
    department: 'IT',
    designation: 'System Analyst',
    phone: '+91 99887 76655',
    email: 'sneha.reddy@company.org',
    basicSalary: 72000,
    status: 'Active',
    joinDate: '2023-08-20',
    employmentType: 'Full-Time',
  },
  {
    id: 'EMP005',
    name: 'Kiran Patel',
    department: 'Operations',
    designation: 'Manager',
    phone: '+91 97654 32109',
    email: 'kiran.patel@company.org',
    basicSalary: 85000,
    status: 'Active',
    joinDate: '2022-04-05',
    employmentType: 'Manager',
  },
  {
    id: 'EMP006',
    name: 'Lasya Sri',
    department: 'IT',
    designation: 'Senior Frontend Engineer',
    phone: '+91 98451 23456',
    email: 'lasya.sri@company.org',
    basicSalary: 78000,
    status: 'Active',
    joinDate: '2024-01-10',
    employmentType: 'Full-Time',
  },
  {
    id: 'EMP007',
    name: 'Anu Varma',
    department: 'Design',
    designation: 'UI/UX Lead',
    phone: '+91 97412 34567',
    email: 'anu.varma@company.org',
    basicSalary: 68000,
    status: 'Active',
    joinDate: '2024-02-15',
    employmentType: 'Full-Time',
  },
  {
    id: 'EMP008',
    name: 'Lakshmi Prasanna',
    department: 'QA',
    designation: 'Lead QA Engineer',
    phone: '+91 96321 45678',
    email: 'lakshmi.prasanna@company.org',
    basicSalary: 70000,
    status: 'Active',
    joinDate: '2023-09-01',
    employmentType: 'Full-Time',
  },
  {
    id: 'EMP009',
    name: 'Vikram Malhotra',
    department: 'Finance',
    designation: 'Senior Financial Analyst',
    phone: '+91 95123 67890',
    email: 'vikram.malhotra@company.org',
    basicSalary: 74000,
    status: 'Active',
    joinDate: '2023-12-05',
    employmentType: 'Full-Time',
  },
  {
    id: 'EMP010',
    name: 'Divya Nair',
    department: 'HR',
    designation: 'Talent Acquisition Specialist',
    phone: '+91 94234 56781',
    email: 'divya.nair@company.org',
    basicSalary: 56000,
    status: 'Active',
    joinDate: '2024-04-12',
    employmentType: 'Full-Time',
  },
  {
    id: 'EMP011',
    name: 'Rajesh Goud',
    department: 'Operations',
    designation: 'Logistics Coordinator',
    phone: '+91 93123 45672',
    email: 'rajesh.goud@company.org',
    basicSalary: 48000,
    status: 'Active',
    joinDate: '2024-05-20',
    employmentType: 'Full-Time',
  },
  {
    id: 'EMP012',
    name: 'Meera Krishnan',
    department: 'Marketing',
    designation: 'Growth Marketing Specialist',
    phone: '+91 92012 34563',
    email: 'meera.krishnan@company.org',
    basicSalary: 62000,
    status: 'Active',
    joinDate: '2023-10-18',
    employmentType: 'Full-Time',
  },
  {
    id: 'EMP013',
    name: 'Siddharth Sen',
    department: 'IT',
    designation: 'Cloud DevOps Engineer',
    phone: '+91 91901 23454',
    email: 'siddharth.sen@company.org',
    basicSalary: 80000,
    status: 'Active',
    joinDate: '2023-05-15',
    employmentType: 'Full-Time',
  },
];

// Helper to generate realistic August 2026 attendance dates (Aug 1 to Aug 18)
const generateSeedAttendance = (): AttendanceRecord[] => {
  const records: AttendanceRecord[] = [];
  const days = 18; // Aug 1 to Aug 18, 2026
  
  const employeePatterns: Record<string, { absences: number[]; leaves: number[]; checkIn: string }> = {
    EMP001: { absences: [4, 12], leaves: [9], checkIn: '09:05 AM' },
    EMP002: { absences: [], leaves: [6], checkIn: '08:55 AM' },
    EMP003: { absences: [5, 14], leaves: [10, 11], checkIn: '09:15 AM' },
    EMP004: { absences: [8], leaves: [15], checkIn: '09:00 AM' },
    EMP005: { absences: [], leaves: [], checkIn: '08:45 AM' },
    EMP006: { absences: [], leaves: [7], checkIn: '08:50 AM' },
    EMP007: { absences: [11], leaves: [], checkIn: '09:00 AM' },
    EMP008: { absences: [], leaves: [14], checkIn: '08:55 AM' },
    EMP009: { absences: [6], leaves: [16], checkIn: '09:10 AM' },
    EMP010: { absences: [10], leaves: [], checkIn: '09:05 AM' },
    EMP011: { absences: [3, 13], leaves: [], checkIn: '09:20 AM' },
    EMP012: { absences: [9], leaves: [17], checkIn: '09:00 AM' },
    EMP013: { absences: [], leaves: [5], checkIn: '08:45 AM' },
  };

  INITIAL_EMPLOYEES.forEach((emp) => {
    const pattern = employeePatterns[emp.id] || { absences: [], leaves: [], checkIn: '09:00 AM' };
    for (let day = 1; day <= days; day++) {
      const dayStr = day < 10 ? `0${day}` : `${day}`;
      const dateStr = `2026-08-${dayStr}`;
      
      let status: 'Present' | 'Absent' | 'Leave' = 'Present';
      let checkIn: string | undefined = pattern.checkIn;
      let checkOut: string | undefined = '05:30 PM';
      let remarks = 'Regular working day';

      if (pattern.absences.includes(day)) {
        status = 'Absent';
        checkIn = undefined;
        checkOut = undefined;
        remarks = 'Unannounced absence';
      } else if (pattern.leaves.includes(day)) {
        status = 'Leave';
        checkIn = undefined;
        checkOut = undefined;
        remarks = 'Approved medical / casual leave';
      }

      // Today is Aug 18 in current time
      if (day === 18) {
        if (emp.id === 'EMP003') {
          status = 'Absent';
          checkIn = undefined;
          checkOut = undefined;
          remarks = 'Sick leave requested';
        } else if (emp.id === 'EMP001') {
          status = 'Leave';
          checkIn = undefined;
          checkOut = undefined;
          remarks = 'Personal day';
        } else {
          status = 'Present';
        }
      }

      records.push({
        id: `ATT-${emp.id}-${dayStr}`,
        employeeId: emp.id,
        employeeName: emp.name,
        department: emp.department,
        date: dateStr,
        status,
        checkInTime: checkIn,
        checkOutTime: checkOut,
        remarks,
      });
    }
  });

  return records;
};

export const INITIAL_ATTENDANCE: AttendanceRecord[] = generateSeedAttendance();

// Generate initial payroll computed strictly from attendance
export const calculateEmployeePayroll = (
  employee: Employee,
  attendanceList: AttendanceRecord[],
  month = 'August 2026',
  workingDaysTotal = 22
): PayrollRecord => {
  const empRecords = attendanceList.filter((a) => a.employeeId === employee.id);
  const presentDays = empRecords.filter((a) => a.status === 'Present').length;
  const absentDays = empRecords.filter((a) => a.status === 'Absent').length;
  const leaveDays = empRecords.filter((a) => a.status === 'Leave').length;

  const perDayRate = Math.round(employee.basicSalary / workingDaysTotal);
  const allowances = Math.round(employee.basicSalary * 0.15); // HRA + Travel Allowance (15%)
  
  // Deduction in C++ engine OOP: (Absent Days * Per Day Rate) + Standard Professional Tax
  const absentDeduction = absentDays * perDayRate;
  const professionalTax = 500;
  const totalDeductions = absentDeduction + professionalTax;
  
  const netSalary = employee.basicSalary + allowances - totalDeductions;

  return {
    id: `PAY-${employee.id}-${month.replace(/\s+/g, '')}`,
    employeeId: employee.id,
    employeeName: employee.name,
    department: employee.department,
    month,
    basicSalary: employee.basicSalary,
    totalWorkingDays: workingDaysTotal,
    presentDays,
    absentDays,
    leaveDays,
    perDayRate,
    allowances,
    deductions: totalDeductions,
    netSalary,
    status: 'Processed',
    processedDate: '2026-08-16',
  };
};

export const INITIAL_PAYROLL: PayrollRecord[] = INITIAL_EMPLOYEES.map((emp) =>
  calculateEmployeePayroll(emp, INITIAL_ATTENDANCE)
);

// Initial Performance data with rating mapping
export const calculateRating = (overallScore: number): PerformanceRating => {
  if (overallScore >= 90) return 'Excellent';
  if (overallScore >= 80) return 'Very Good';
  if (overallScore >= 70) return 'Good';
  if (overallScore >= 55) return 'Average';
  return 'Needs Improvement';
};

export const INITIAL_PERFORMANCE: PerformanceRecord[] = [
  {
    id: 'PERF-EMP001',
    employeeId: 'EMP001',
    employeeName: 'Arun Kumar',
    department: 'IT',
    designation: 'Software Developer',
    period: 'Q3 2026 (Aug Evaluation)',
    productivityScore: 92,
    attendanceScore: 84,
    qualityScore: 90,
    teamworkScore: 88,
    overallScore: 88.5,
    rating: 'Very Good',
    evaluationDate: '2026-08-15',
    evaluatorComments: 'Delivers robust code on time. Strong mastery in C++ and API design.',
  },
  {
    id: 'PERF-EMP002',
    employeeId: 'EMP002',
    employeeName: 'Priya Sharma',
    department: 'HR',
    designation: 'HR Executive',
    period: 'Q3 2026 (Aug Evaluation)',
    productivityScore: 88,
    attendanceScore: 95,
    qualityScore: 92,
    teamworkScore: 94,
    overallScore: 92.2,
    rating: 'Excellent',
    evaluationDate: '2026-08-15',
    evaluatorComments: 'Exceptional HR coordination and employee onboarding processes.',
  },
  {
    id: 'PERF-EMP003',
    employeeId: 'EMP003',
    employeeName: 'Rahul Singh',
    department: 'Finance',
    designation: 'Accountant',
    period: 'Q3 2026 (Aug Evaluation)',
    productivityScore: 78,
    attendanceScore: 78,
    qualityScore: 82,
    teamworkScore: 80,
    overallScore: 79.5,
    rating: 'Good',
    evaluationDate: '2026-08-14',
    evaluatorComments: 'Accurate balance sheets and expense reconciliations. Punctuality can improve.',
  },
  {
    id: 'PERF-EMP004',
    employeeId: 'EMP004',
    employeeName: 'Sneha Reddy',
    department: 'IT',
    designation: 'System Analyst',
    period: 'Q3 2026 (Aug Evaluation)',
    productivityScore: 94,
    attendanceScore: 89,
    qualityScore: 95,
    teamworkScore: 91,
    overallScore: 92.2,
    rating: 'Excellent',
    evaluationDate: '2026-08-16',
    evaluatorComments: 'Superb architecture analysis and technical requirements documentation.',
  },
  {
    id: 'PERF-EMP005',
    employeeId: 'EMP005',
    employeeName: 'Kiran Patel',
    department: 'Operations',
    designation: 'Manager',
    period: 'Q3 2026 (Aug Evaluation)',
    productivityScore: 96,
    attendanceScore: 100,
    qualityScore: 94,
    teamworkScore: 98,
    overallScore: 97.0,
    rating: 'Excellent',
    evaluationDate: '2026-08-16',
    evaluatorComments: 'Exemplary leadership, 100% attendance consistency, and seamless department operations.',
  },
  {
    id: 'PERF-EMP006',
    employeeId: 'EMP006',
    employeeName: 'Lasya Sri',
    department: 'IT',
    designation: 'Senior Frontend Engineer',
    period: 'Q3 2026 (Aug Evaluation)',
    productivityScore: 95,
    attendanceScore: 94,
    qualityScore: 96,
    teamworkScore: 92,
    overallScore: 94.2,
    rating: 'Excellent',
    evaluationDate: '2026-08-16',
    evaluatorComments: 'Outstanding frontend architectural design, responsive components, and clean UI engineering.',
  },
  {
    id: 'PERF-EMP007',
    employeeId: 'EMP007',
    employeeName: 'Anu Varma',
    department: 'Design',
    designation: 'UI/UX Lead',
    period: 'Q3 2026 (Aug Evaluation)',
    productivityScore: 90,
    attendanceScore: 92,
    qualityScore: 94,
    teamworkScore: 90,
    overallScore: 91.5,
    rating: 'Excellent',
    evaluationDate: '2026-08-15',
    evaluatorComments: 'Exceptional user experience designs, design system cohesion, and prototyping speed.',
  },
  {
    id: 'PERF-EMP008',
    employeeId: 'EMP008',
    employeeName: 'Lakshmi Prasanna',
    department: 'QA',
    designation: 'Lead QA Engineer',
    period: 'Q3 2026 (Aug Evaluation)',
    productivityScore: 93,
    attendanceScore: 96,
    qualityScore: 95,
    teamworkScore: 89,
    overallScore: 93.2,
    rating: 'Excellent',
    evaluationDate: '2026-08-16',
    evaluatorComments: 'Thorough test suites, automated regression testing, and zero-defect deployment tracking.',
  },
  {
    id: 'PERF-EMP009',
    employeeId: 'EMP009',
    employeeName: 'Vikram Malhotra',
    department: 'Finance',
    designation: 'Senior Financial Analyst',
    period: 'Q3 2026 (Aug Evaluation)',
    productivityScore: 86,
    attendanceScore: 88,
    qualityScore: 89,
    teamworkScore: 85,
    overallScore: 87.0,
    rating: 'Very Good',
    evaluationDate: '2026-08-14',
    evaluatorComments: 'Rigorous financial modeling, budget forecasting, and department audit compliance.',
  },
  {
    id: 'PERF-EMP010',
    employeeId: 'EMP010',
    employeeName: 'Divya Nair',
    department: 'HR',
    designation: 'Talent Acquisition Specialist',
    period: 'Q3 2026 (Aug Evaluation)',
    productivityScore: 84,
    attendanceScore: 90,
    qualityScore: 86,
    teamworkScore: 92,
    overallScore: 88.0,
    rating: 'Very Good',
    evaluationDate: '2026-08-15',
    evaluatorComments: 'Strong candidate sourcing pipeline and streamlined hiring interview cycles.',
  },
  {
    id: 'PERF-EMP011',
    employeeId: 'EMP011',
    employeeName: 'Rajesh Goud',
    department: 'Operations',
    designation: 'Logistics Coordinator',
    period: 'Q3 2026 (Aug Evaluation)',
    productivityScore: 80,
    attendanceScore: 85,
    qualityScore: 82,
    teamworkScore: 84,
    overallScore: 82.8,
    rating: 'Very Good',
    evaluationDate: '2026-08-15',
    evaluatorComments: 'Reliable inventory tracking and efficient logistical resource allocations.',
  },
  {
    id: 'PERF-EMP012',
    employeeId: 'EMP012',
    employeeName: 'Meera Krishnan',
    department: 'Marketing',
    designation: 'Growth Marketing Specialist',
    period: 'Q3 2026 (Aug Evaluation)',
    productivityScore: 87,
    attendanceScore: 90,
    qualityScore: 88,
    teamworkScore: 91,
    overallScore: 89.0,
    rating: 'Very Good',
    evaluationDate: '2026-08-16',
    evaluatorComments: 'Creative campaign strategies with high ROI and engaging social acquisition outreach.',
  },
  {
    id: 'PERF-EMP013',
    employeeId: 'EMP013',
    employeeName: 'Siddharth Sen',
    department: 'IT',
    designation: 'Cloud DevOps Engineer',
    period: 'Q3 2026 (Aug Evaluation)',
    productivityScore: 96,
    attendanceScore: 95,
    qualityScore: 97,
    teamworkScore: 93,
    overallScore: 95.2,
    rating: 'Excellent',
    evaluationDate: '2026-08-16',
    evaluatorComments: 'Flawless CI/CD automation, cloud infrastructure uptime, and developer tooling.',
  },
];

export const INITIAL_FILE_RECORDS: FileRecordInfo[] = [
  {
    id: 'file-emp',
    filename: 'employees.dat',
    description: 'Binary serialized records of all registered employees and contract profiles.',
    recordCount: 13,
    sizeBytes: 6656,
    lastUpdated: '2026-08-17 18:30:12',
    cppStructName: 'struct EmployeeRecord { char id[10]; char name[50]; char dept[30]; double basicSalary; };',
    storageMode: 'std::ios::binary | std::ios::in | std::ios::out',
    status: 'Synced',
    sampleCppCode: `// C++ Binary Write
std::ofstream file("employees.dat", std::ios::binary | std::ios::app);
EmployeeRecord record;
strncpy(record.id, emp.getId().c_str(), sizeof(record.id));
strncpy(record.name, emp.getName().c_str(), sizeof(record.name));
record.basicSalary = emp.getBasicSalary();
file.write(reinterpret_cast<char*>(&record), sizeof(EmployeeRecord));
file.close();`,
    rawPreview: [
      '00000000: 454d 5030 3031 0000 0000 4172 756e 204b  EMP001....Arun K',
      '00000010: 756d 6172 0000 0000 0000 0000 0000 0000  umar............',
      '00000020: 4954 0000 0000 0000 0000 0000 0000 0000  IT..............',
      '00000030: 0000 0000 0000 f0bf 0000 0000 00fc ef40  ............@...',
      '00000040: 454d 5030 3032 0000 0000 5072 6979 6120  EMP002....Priya ',
    ],
  },
  {
    id: 'file-att',
    filename: 'attendance.dat',
    description: 'Sequential daily timestamp logs and attendance status flags.',
    recordCount: 234,
    sizeBytes: 18720,
    lastUpdated: '2026-08-17 19:15:00',
    cppStructName: 'struct AttendanceEntry { char empId[10]; char date[11]; char status[10]; };',
    storageMode: 'std::ios::binary | std::ios::in | std::ios::out',
    status: 'Synced',
    sampleCppCode: `// C++ Attendance Stream Check
std::ifstream inFile("attendance.dat", std::ios::binary);
AttendanceEntry entry;
while(inFile.read(reinterpret_cast<char*>(&entry), sizeof(AttendanceEntry))) {
    if(strcmp(entry.empId, targetId) == 0 && strcmp(entry.status, "Present") == 0) {
        presentCount++;
    }
}
inFile.close();`,
    rawPreview: [
      '00000000: 454d 5030 3031 0000 3230 3236 2d30 382d  EMP001..2026-08-',
      '00000010: 3031 0000 5072 6573 656e 7400 0000 0000  01..Present.....',
      '00000020: 454d 5030 3031 0000 3230 3236 2d30 382d  EMP001..2026-08-',
      '00000030: 3032 0000 5072 6573 656e 7400 0000 0000  02..Present.....',
    ],
  },
  {
    id: 'file-pay',
    filename: 'payroll.dat',
    description: 'Computed monthly salary slips with deductions and net payout registers.',
    recordCount: 13,
    sizeBytes: 4992,
    lastUpdated: '2026-08-16 17:45:00',
    cppStructName: 'struct PayrollRecordStruct { char empId[10]; double basic; double allowance; double deduction; double net; };',
    storageMode: 'std::ios::binary | std::ios::in | std::ios::out',
    status: 'Synced',
    sampleCppCode: `// C++ Payroll Binary Append
std::ofstream pFile("payroll.dat", std::ios::binary | std::ios::app);
PayrollRecordStruct payData;
payData.basic = basicSalary;
payData.net = calculateNetSalary(basicSalary, workingDays, presentDays);
pFile.write(reinterpret_cast<char*>(&payData), sizeof(PayrollRecordStruct));
pFile.close();`,
    rawPreview: [
      '00000000: 454d 5030 3031 0000 0000 0000 0000 00fc  EMP001..........',
      '00000010: ef40 0000 0000 0000 c340 0000 0000 00c0  .@.......@......',
      '00000020: e140 0000 0000 0088 f140 0000 0000 0000  .@.....@........',
    ],
  },
  {
    id: 'file-perf',
    filename: 'performance.dat',
    description: 'Quarterly evaluation matrices, overall scores, and qualitative notes.',
    recordCount: 13,
    sizeBytes: 5317,
    lastUpdated: '2026-08-16 18:00:00',
    cppStructName: 'struct PerformanceEntry { char empId[10]; float productivity; float attendance; float overall; char rating[20]; };',
    storageMode: 'std::ios::binary | std::ios::in | std::ios::out',
    status: 'Synced',
    sampleCppCode: `// C++ Performance Evaluator File Storage
std::fstream perfFile("performance.dat", std::ios::in | std::ios::out | std::ios::binary);
PerformanceEntry entry;
// Read or update entry based on Employee ID key`,
    rawPreview: [
      '00000000: 454d 5030 3031 0000 0000 0000 0000 42b8  EMP001........B.',
      '00000010: 0000 42a8 0000 42b1 5665 7279 2047 6f6f  ..B...B.Very Goo',
      '00000020: 6400 0000 0000 0000 0000 0000 0000 0000  d...............',
    ],
  },
];

export const OOP_CONCEPTS: OOPConceptInfo[] = [
  {
    id: 'classes-objects',
    title: 'Classes & Objects',
    subtitle: 'Foundation of System Entities',
    iconName: 'Boxes',
    mappedModule: 'Employee & Attendance Core Entities',
    description:
      'The Employee, AttendanceRecord, and Department classes serve as blueprints modeling real-world organizational entities. Each instantiated object retains its state and lifecycle independently.',
    keyPrinciples: [
      'Classes define blueprints with attributes (id, name, basicSalary) and member methods.',
      'Objects are concrete runtime instances stored in memory and synchronized to binary storage.',
      'Constructors enforce state validation upon initialization.',
    ],
    realWorldAnalogy: 'Like an official HR hiring form template (Class) that creates an individual personnel file (Object) for each joined worker.',
    cppSnippet: `class Employee {
private:
    std::string empId;
    std::string fullName;
    std::string department;
    double basicSalary;

public:
    // Parameterized Constructor
    Employee(std::string id, std::string name, std::string dept, double salary)
        : empId(id), fullName(name), department(dept), basicSalary(salary) {}

    // Member function to display details
    void displayDetails() const {
        std::cout << "ID: " << empId << " | Name: " << fullName 
                  << " | Dept: " << department << " | Salary: Rs. " << basicSalary << std::endl;
    }
};`,
  },
  {
    id: 'encapsulation',
    title: 'Encapsulation & Data Hiding',
    subtitle: 'Securing Sensitive HR & Salary Fields',
    iconName: 'ShieldCheck',
    mappedModule: 'Payroll & Salary Security Layer',
    description:
      'Employee salary records, bank details, and disciplinary notes are declared private. Access is strictly controlled via validated getters and setters to maintain data integrity.',
    keyPrinciples: [
      'Private data members prevent accidental unauthorized mutation from external scopes.',
      'Public getters/setters enforce business constraints (e.g., salary cannot be negative).',
      'Protects internal memory representation from system corruption.',
    ],
    realWorldAnalogy: 'Like a locked HR payroll vault where only verified staff can deposit or withdraw records via secure access procedures.',
    cppSnippet: `class PayrollAccount {
private:
    double basicSalary;
    double deductions;
    double allowances;

public:
    // Encapsulated setter with validation logic
    void setBasicSalary(double salary) {
        if (salary >= 0.0) {
            this->basicSalary = salary;
        } else {
            throw std::invalid_argument("Salary cannot be negative!");
        }
    }

    double getNetSalary() const {
        return basicSalary + allowances - deductions;
    }
};`,
  },
  {
    id: 'inheritance',
    title: 'Inheritance & Code Reusability',
    subtitle: 'Hierarchy of Staff, Managers, and Contractors',
    iconName: 'GitFork',
    mappedModule: 'Role-Based Organizational Hierarchy',
    description:
      'Base class Employee is extended by FullTimeEmployee, Manager, and Contractor classes. Derived classes inherit base identity attributes while providing role-specific calculation policies.',
    keyPrinciples: [
      'Code reusability through base class hierarchy.',
      'Derived classes extend base properties with department allowances and bonuses.',
      'Enables clean categorization and modular maintenance.',
    ],
    realWorldAnalogy: 'All staff share baseline company IDs and email structures, but Executives receive manager allowances and contractors work on hourly rates.',
    cppSnippet: `// Base Class
class Employee {
protected:
    std::string empId;
    std::string name;
    double baseRate;
public:
    Employee(std::string id, std::string n, double rate) 
        : empId(id), name(n), baseRate(rate) {}
};

// Derived Class inheriting Employee
class Manager : public Employee {
private:
    double executiveBonus;
public:
    Manager(std::string id, std::string n, double rate, double bonus)
        : Employee(id, n, rate), executiveBonus(bonus) {}

    double calculateTotalCompensation() const {
        return baseRate + executiveBonus;
    }
};`,
  },
  {
    id: 'polymorphism',
    title: 'Polymorphism (Dynamic Binding)',
    subtitle: 'Virtual Salary & Evaluation Calculations',
    iconName: 'RefreshCw',
    mappedModule: 'Dynamic Payroll Calculation Engine',
    description:
      'Using virtual methods (`virtual double calculateSalary() = 0;`), the payroll engine dynamically computes paychecks at runtime depending on the concrete derived employee type via base pointers.',
    keyPrinciples: [
      'Virtual functions facilitate runtime dynamic dispatch via vtables.',
      'Enables uniform collection processing (e.g., std::vector<Employee*>).',
      'Decouples processing algorithms from concrete employee subtypes.',
    ],
    realWorldAnalogy: 'The payroll batch runner calls "calculatePay()" on 100 workers in a loop without needing if/else branches for each employment category.',
    cppSnippet: `class Employee {
public:
    virtual ~Employee() = default;
    // Pure virtual method for polymorphic payroll
    virtual double calculatePayroll(int presentDays, int totalDays) const = 0;
};

class SalariedEmployee : public Employee {
private:
    double monthlySalary;
public:
    SalariedEmployee(double sal) : monthlySalary(sal) {}
    double calculatePayroll(int present, int total) const override {
        double perDay = monthlySalary / total;
        return perDay * present;
    }
};

// Execution via Polymorphic Base Pointer
void processAllSalaries(const std::vector<Employee*>& staff) {
    for (const auto* emp : staff) {
        std::cout << "Computed: $" << emp->calculatePayroll(20, 22) << "\\n";
    }
}`,
  },
  {
    id: 'file-handling',
    title: 'File Handling & Persistence',
    subtitle: 'Binary Stream I/O Serialization',
    iconName: 'HardDrive',
    mappedModule: 'C++ fstream Data Storage Engine',
    description:
      'Uses std::fstream with std::ios::binary to store and retrieve binary records of employees, daily attendance logs, and payroll registers with minimal disk footprint and lightning-fast I/O.',
    keyPrinciples: [
      'Direct binary memory dumping with reinterpret_cast for peak performance.',
      'File read/write operations with error state checking (good(), fail(), eof()).',
      'Persistent audit trail surviving system shutdowns and reboots.',
    ],
    realWorldAnalogy: 'Writing structured binary records straight to disk like a high-speed database engine file format (.dat).',
    cppSnippet: `class FileHandler {
public:
    static void saveEmployee(const EmployeeRecord& emp) {
        std::ofstream outFile("employees.dat", std::ios::binary | std::ios::app);
        if (!outFile) {
            std::cerr << "Fatal: Unable to open binary stream!" << std::endl;
            return;
        }
        outFile.write(reinterpret_cast<const char*>(&emp), sizeof(EmployeeRecord));
        outFile.close();
    }

    static std::vector<EmployeeRecord> loadAll() {
        std::vector<EmployeeRecord> list;
        std::ifstream inFile("employees.dat", std::ios::binary);
        EmployeeRecord temp;
        while (inFile.read(reinterpret_cast<char*>(&temp), sizeof(EmployeeRecord))) {
            list.push_back(temp);
        }
        return list;
    }
};`,
  },
];

export const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-1',
    type: 'attendance',
    title: 'Attendance Log Synchronized',
    description: 'Marked Present for EMP005 Kiran Patel (08:45 AM).',
    timestamp: 'Today at 08:45 AM',
    severity: 'success',
  },
  {
    id: 'act-2',
    type: 'payroll',
    title: 'Payroll Calculation Cycle Ran',
    description: 'Computed August 2026 salary for 5 employees with deduction checks.',
    timestamp: 'Yesterday at 05:30 PM',
    severity: 'info',
  },
  {
    id: 'act-3',
    type: 'performance',
    title: 'Performance Score Evaluated',
    description: 'EMP004 Sneha Reddy awarded 92.2 rating (Excellent).',
    timestamp: '2 days ago',
    severity: 'success',
  },
  {
    id: 'act-4',
    type: 'attendance',
    title: 'Leave Request Recorded',
    description: 'EMP001 Arun Kumar approved for casual leave on 2026-08-18.',
    timestamp: '2 days ago',
    severity: 'warning',
  },
  {
    id: 'act-5',
    type: 'employee',
    title: 'System Initialized',
    description: 'C++ OOP In-Memory Cache and Data Handlers loaded 5 records.',
    timestamp: '3 days ago',
    severity: 'default',
  },
];

export const COMPARISON_DATA = [
  {
    feature: 'Data Storage & Persistence',
    traditional: 'Manual paper registers or isolated Excel sheets',
    proposed: 'Structured binary files (.dat) using C++ std::fstream with high-speed read/write',
    advantage: 'Automated, non-volatile, zero manual duplicate entries',
  },
  {
    feature: 'Attendance Tracking',
    traditional: 'Physical sign-in sheets prone to proxy signing',
    proposed: 'Timestamped digital records with instant presence percentage calculation',
    advantage: 'Precise daily status, instant attendance rate deduction calculations',
  },
  {
    feature: 'Payroll Processing',
    traditional: 'Manual calculation of deductions, high human error rate',
    proposed: 'OOP Dynamic Payroll Engine with automatic absent-day penalty deduction',
    advantage: '100% mathematical accuracy, instant payslip generation',
  },
  {
    feature: 'Performance Evaluation',
    traditional: 'Subjective yearly paper reviews with delayed feedback',
    proposed: 'Multi-criteria weighted metric scoring (Productivity, Quality, Attendance, Teamwork)',
    advantage: 'Data-driven, objective, transparent performance distribution ratings',
  },
  {
    feature: 'Architecture & Modularity',
    traditional: 'Monolithic or disjointed script tools',
    proposed: 'Robust OOP principles (Encapsulation, Polymorphism, Inheritance)',
    advantage: 'Easily extensible for new employee types and enterprise modules',
  },
  {
    feature: 'Report Generation',
    traditional: 'Tedious multi-day manual report compilation',
    proposed: 'Instant 1-click printable reports and CSV data export',
    advantage: 'Real-time operational visibility for management & audits',
  },
];

export const SYSTEM_BENCHMARK_CHART_DATA = [
  { metric: 'Payroll Time (min)', traditional: 180, proposedCpp: 2 },
  { metric: 'Error Rate (%)', traditional: 18, proposedCpp: 0.2 },
  { metric: 'Report Gen (sec)', traditional: 1200, proposedCpp: 1.5 },
  { metric: 'Data Entry Time (min)', traditional: 60, proposedCpp: 5 },
];
