export interface HomeFilter {
    // branchCode?: string;
    // year?: number;
}

export interface DepositFilter {
    branchCode?: string;
    productCode?: string;
    schemeCode?: string;
    customerCategory?: string;
    accountStatus?: string;
    gender?: string;
    year?: number;
    month?: number;
}

export interface LoanFilter {
    branchCode?: string;
    schemeCode?: string;
    purpose?: string;
    segment?: string;
    prioritySector?: string;
    secureType?: string;
    accountStatus?: string;
    year?: number;
    month?: number;
}

export interface MonthlyTrendFilter {
    year?: number;
    month?: number;
}

export interface SummaryFilter {
    branchCode?: string;
}

export interface HomeKpi {
    totalLoanAccounts: number;
    totalLoanCustomers: number;
    totalLoanOutstanding: number;
    avgLoanInterest: number;
    totalDepositAccounts: number;
    totalDepositCustomers: number;
    totalDepositBalance: number;
    avgDepositInterest: number;
    activeLoanAccounts: number;
    activeDepositAccounts: number;
    // branchCode?: string;
    // year?: number;
}

export interface DepositAnalysis {
    branchCode?: string;
    productCode?: string;
    schemeCode?: string;
    customerCategory?: string;
    accountStatus?: string;
    customerGender?: string;
    accountCount?: number;
    totalBalance?: number;
    totalDepositAmount?: number;
    avgInterestRate?: number;
    openYear?: number;
    openMonth?: number;
}

export interface LoanAnalysis {
    branchCode?: string;
    loanSchemeCode?: string;
    purpose?: string;
    prioritySector?: string;
    segment?: string;
    secureUnsecure?: string;
    accountStatus?: string;
    loanCount?: number;
    totalSanctionAmount?: number;
    totalOutstanding?: number;
    totalOverdueAmount?: number;
    avgInterestRate?: number;
    disbursementYear?: number;
    disbursementMonth?: number;
}

export interface MonthlyTrend {
    year?: number;
    month?: number;
    totalLoanAmount?: number;
    totalDepositAmount?: number;
    netPosition?: number;
    loanDepositRatio?: number;
}

export interface BankingSummary {
    branchCode?: string;
    totalLoanAccounts?: number;
    totalLoanAmount?: number;
    totalDepositAccounts?: number;
    totalDepositAmount?: number;
    netPosition?: number;
    loanDepositRatio?: number;
}


export interface HomeCustomerSummary {
    totalDepositCustomers: number;
    totalLoanCustomers: number;
    totalCustomers: number;
    npaCustomers: number;
}

export interface AvailableDate {
    date: string;  //YYYY-MM-DD format
}


export interface DepositOpeningSummary {
    totalDepositOpenLast30Days: number;
    totalDepositAccountInBank: number;
    totalDepositAmount: number;
    openingPercentage: number;
}