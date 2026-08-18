import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Employee,
  AttendanceRecord,
  PayrollRecord,
  PerformanceRecord,
  FileRecordInfo,
  SystemStats,
  ActivityItem,
  ToastNotification,
} from '../types';
import { apiService } from '../services/api';

interface User {
  username: string;
  name: string;
  role: string;
  avatarUrl: string;
}

interface AppContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string, pass: string) => boolean;
  demoLogin: () => void;
  logout: () => void;
  
  // Data states
  employees: Employee[];
  attendance: AttendanceRecord[];
  payroll: PayrollRecord[];
  performance: PerformanceRecord[];
  fileRecords: FileRecordInfo[];
  stats: SystemStats | null;
  activities: ActivityItem[];
  isLoading: boolean;

  // Actions
  refreshAllData: () => Promise<void>;
  resetDemoData: () => Promise<void>;

  // Toast
  toasts: ToastNotification[];
  showToast: (message: string, type?: 'success' | 'info' | 'warning' | 'error', title?: string) => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('cpp_ems_user');
    return saved ? JSON.parse(saved) : {
      username: 'admin',
      name: 'Dr. Rajesh Sharma (Admin)',
      role: 'System Administrator & Lead Evaluator',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    };
  });

  const [employees, setEmployees] = useState<Employee[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [payroll, setPayroll] = useState<PayrollRecord[]>([]);
  const [performance, setPerformance] = useState<PerformanceRecord[]>([]);
  const [fileRecords, setFileRecords] = useState<FileRecordInfo[]>([]);
  const [stats, setStats] = useState<SystemStats | null>(null);
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Toast state
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  const showToast = useCallback(
    (message: string, type: 'success' | 'info' | 'warning' | 'error' = 'success', title?: string) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
      setToasts((prev) => [...prev, { id, message, type, title, duration: 4000 }]);

      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    },
    []
  );

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const refreshAllData = useCallback(async () => {
    try {
      setIsLoading(true);
      const [empData, attData, payData, perfData, fileData, statsData, actData] =
        await Promise.all([
          apiService.getEmployees(),
          apiService.getAttendance(),
          apiService.getPayrollRecords(),
          apiService.getPerformanceRecords(),
          apiService.getFileRecords(),
          apiService.getSystemStats(),
          apiService.getRecentActivities(),
        ]);

      setEmployees(empData);
      setAttendance(attData);
      setPayroll(payData);
      setPerformance(perfData);
      setFileRecords(fileData);
      setStats(statsData);
      setActivities(actData);
    } catch (err) {
      console.error('Failed to load C++ simulation data', err);
      showToast('Error syncing with C++ data layer', 'error');
    } finally {
      setIsLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    refreshAllData();
  }, [refreshAllData]);

  const login = (username: string, pass: string): boolean => {
    if (username.trim().toLowerCase() === 'admin' && pass === 'admin123') {
      const adminUser: User = {
        username: 'admin',
        name: 'System Admin (HR & Operations)',
        role: 'Faculty / Admin Evaluator',
        avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
      };
      setUser(adminUser);
      localStorage.setItem('cpp_ems_user', JSON.stringify(adminUser));
      showToast('Welcome back! Signed in to C++ EMS Control Panel.', 'success', 'Login Successful');
      return true;
    }
    showToast('Invalid credentials. Use admin / admin123 or Demo Login.', 'error', 'Authentication Failed');
    return false;
  };

  const demoLogin = () => {
    const adminUser: User = {
      username: 'admin',
      name: 'Administrator (Demo Mode)',
      role: 'C++ OOP Academic Project Evaluator',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    };
    setUser(adminUser);
    localStorage.setItem('cpp_ems_user', JSON.stringify(adminUser));
    showToast('Signed in with Demo Credentials.', 'info', 'Demo Session Active');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cpp_ems_user');
    showToast('Logged out of C++ EMS Dashboard.', 'info');
  };

  const resetDemoData = async () => {
    await apiService.resetDemoData();
    await refreshAllData();
    showToast('Reset all data to initial 5 C++ seed employees.', 'info', 'Demo Reset');
  };

  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        demoLogin,
        logout,
        employees,
        attendance,
        payroll,
        performance,
        fileRecords,
        stats,
        activities,
        isLoading,
        refreshAllData,
        resetDemoData,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
