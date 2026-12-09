import React, { createContext, useContext, useState, useEffect } from 'react';
import { CompanyDto, FinancialYearDto } from '@quarrybooks/shared';
import { apiClient } from '../services/api/client';

interface CompanyContextType {
  company: CompanyDto | null;
  financialYears: FinancialYearDto[];
  activeFY: FinancialYearDto | null;
  isLoading: boolean;
  refreshCompanyData: () => Promise<void>;
  refresh: () => Promise<void>;
  togglePeriodLock: (yearId: string, isLocked: boolean) => Promise<void>;
}

const CompanyContext = createContext<CompanyContextType | undefined>(undefined);

export const CompanyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [company, setCompany] = useState<CompanyDto | null>({
    id: '50000000-0000-0000-0000-000000000001',
    name: 'Jetty Satyanarayana & Others',
    tradeName: 'Jetty Stone Crushing Unit',
    gstin: '37AAAAJ1234A1Z5',
    pan: 'AAAAJ1234A',
    stateCode: '37',
    phone: '+91 98480 12345',
    email: 'accounts@jettysatyanarayana.com',
    address: 'Sy. No. 142/2, Quarry Site, Stone Crushing Zone, Andhra Pradesh',
    currency: 'INR'
  });

  const [financialYears, setFinancialYears] = useState<FinancialYearDto[]>([
    {
      id: '60000000-0000-0000-0000-000000000001',
      companyId: '50000000-0000-0000-0000-000000000001',
      code: '2026-27',
      startDate: '2026-04-01',
      endDate: '2027-03-31',
      isCurrent: true,
      isLocked: false
    }
  ]);

  const [activeFY, setActiveFY] = useState<FinancialYearDto | null>(() => financialYears[0]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const refreshCompanyData = async () => {
    setIsLoading(true);
    try {
      const comp = await apiClient.get<CompanyDto>('company');
      setCompany(comp);
      if (comp?.id) {
        const years = await apiClient.get<FinancialYearDto[]>(`company/${comp.id}/financial-years`);
        setFinancialYears(years);
        const curr = years.find((y) => y.isCurrent) || years[0] || null;
        setActiveFY(curr);
      }
    } catch (e) {
      console.warn('Could not fetch remote company data (using cached state):', e);
    } finally {
      setIsLoading(false);
    }
  };

  const togglePeriodLock = async (yearId: string, isLocked: boolean) => {
    if (!company?.id) return;
    try {
      await apiClient.put(`company/${company.id}/financial-years/${yearId}/lock`, { isLocked });
      setFinancialYears((prev) =>
        prev.map((fy) => (fy.id === yearId ? { ...fy, isLocked } : fy))
      );
      if (activeFY?.id === yearId) {
        setActiveFY((prev) => (prev ? { ...prev, isLocked } : null));
      }
    } catch (e) {
      console.error('Failed to toggle financial period lock:', e);
      throw e;
    }
  };

  useEffect(() => {
    refreshCompanyData();
  }, []);

  return (
    <CompanyContext.Provider
      value={{
        company,
        financialYears,
        activeFY,
        isLoading,
        refreshCompanyData,
        refresh: refreshCompanyData,
        togglePeriodLock
      }}
    >
      {children}
    </CompanyContext.Provider>
  );
};

export const useCompany = (): CompanyContextType => {
  const context = useContext(CompanyContext);
  if (!context) {
    throw new Error('useCompany must be used within a CompanyProvider');
  }
  return context;
};
