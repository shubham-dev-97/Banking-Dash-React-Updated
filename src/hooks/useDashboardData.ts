import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '../services/api';
import {
    HomeFilter, DepositFilter, LoanFilter,
    MonthlyTrendFilter, SummaryFilter
} from '../types';

export const useHomeKpi = (filter?: HomeFilter) => {
    return useQuery({
        queryKey: ['homeKpi', filter],
        queryFn: () => dashboardApi.getHomeKpi(filter),
    });
};

export const useDepositAnalysis = (filter?: DepositFilter) => {
    return useQuery({
        queryKey: ['depositAnalysis', filter],
        queryFn: () => dashboardApi.getDepositAnalysis(filter),
    });
};

export const useLoanAnalysis = (filter?: LoanFilter) => {
    return useQuery({
        queryKey: ['loanAnalysis', filter],
        queryFn: () => dashboardApi.getLoanAnalysis(filter),
    });
};

export const useMonthlyTrend = (filter?: MonthlyTrendFilter) => {
    return useQuery({
        queryKey: ['monthlyTrend', filter],
        queryFn: () => dashboardApi.getMonthlyTrend(filter),
    });
};

export const useBankingSummary = (filter?: SummaryFilter) => {
    return useQuery({
        queryKey: ['bankingSummary', filter],
        queryFn: () => dashboardApi.getSummary(filter),
    });
};


export const useHomeCustomerSummary = (asOnDate?: string) => {
    // If no date provided, use '2025-03-31'
    const dateToUse = asOnDate || '2025-03-31';
    
    return useQuery({
        queryKey: ['homeCustomerSummary', dateToUse],
        queryFn: () => dashboardApi.getHomeCustomerSummary(dateToUse),
    });
};