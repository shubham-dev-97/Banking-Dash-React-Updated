import axios from 'axios';
import {
    HomeFilter, HomeKpi,
    DepositFilter, DepositAnalysis,
    LoanFilter, LoanAnalysis,
    MonthlyTrendFilter, MonthlyTrend,
    SummaryFilter, BankingSummary,HomeCustomerSummary, DepositOpeningSummary 
} from '../types';


const API_BASE_URL = 'https://localhost:7009/api/dashboard';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const dashboardApi = {
    getHomeKpi: async (filter?: HomeFilter): Promise<HomeKpi> => {
        const response = await api.get<HomeKpi>('/home-kpi', { params: filter });
        return response.data;
    },

    getDepositAnalysis: async (filter?: DepositFilter): Promise<DepositAnalysis[]> => {
        const response = await api.get<DepositAnalysis[]>('/deposit-analysis', { params: filter });
        return response.data;
    },

    getLoanAnalysis: async (filter?: LoanFilter): Promise<LoanAnalysis[]> => {
        const response = await api.get<LoanAnalysis[]>('/loan-analysis', { params: filter });
        return response.data;
    },

    getMonthlyTrend: async (filter?: MonthlyTrendFilter): Promise<MonthlyTrend[]> => {
        const response = await api.get<MonthlyTrend[]>('/monthly-trend', { params: filter });
        return response.data;
    },

    getSummary: async (filter?: SummaryFilter): Promise<BankingSummary[]> => {
        const response = await api.get<BankingSummary[]>('/summary', { params: filter });
        return response.data;
    },

    getHomeCustomerSummary: async (asOnDate?: string): Promise<HomeCustomerSummary> => {
    console.log('🏠 Fetching home customer summary', asOnDate ? `for date: ${asOnDate}` : 'for today');
    const params = asOnDate ? { asOnDate } : {};
    const response = await api.get<HomeCustomerSummary>('/home-customer-summary', { params });
    console.log('🏠 Home customer summary response:', response.data);
    return response.data;
    },

    getAvailableDates: async (): Promise<string[]> => {
    console.log('📅 Fetching available dates');
    const response = await api.get<string[]>('/available-dates');
    console.log('📅 Available dates:', response.data);
    return response.data;
    },


    getDepositOpeningSummary: async (asOnDate: string): Promise<DepositOpeningSummary> => {
    console.log('💰 Fetching deposit opening summary for date:', asOnDate);
    const response = await api.get<DepositOpeningSummary>('/deposit-opening-summary', { 
        params: { asOnDate } 
    });
    console.log('💰 Deposit opening summary:', response.data);
    return response.data;
},
};