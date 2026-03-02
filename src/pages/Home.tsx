import React, { useState, useEffect } from 'react';
import {
    Box, Container, Grid, Paper,
    Typography, FormControl, InputLabel,
    Select, MenuItem, TextField,
    Card, CardContent, Avatar, Stack
} from '@mui/material';
import {
    AccountBalance, People, TrendingUp, Savings,
    Warning, Assessment, AttachMoney, AccountBalanceWallet,
    TrendingDown, TrendingFlat, PeopleAlt,CalendarToday, Percent 
} from '@mui/icons-material';
import { useHomeKpi, useBankingSummary, useMonthlyTrend, useDepositAnalysis, useLoanAnalysis } from '../hooks/useDashboardData';
import { useHomeCustomerSummary, useAvailableDates } from '../hooks/useCustomerData';
import { formatCurrency, formatNumber, formatPercentage } from '../utils/formatters';
import MonthlyTrendChart from '../components/dashboard/MonthlyTrendChart';
import { useDepositOpeningSummary } from '../hooks/useDepositData';

// Define types for the totals accumulator
interface TotalsAccumulator {
    totalLoans: number;
    totalDeposits: number;
    totalLoanAccounts: number;
    totalDepositAccounts: number;
}

const Home: React.FC = () => {
    const [branchCode, setBranchCode] = useState<string>('');
    const [year, setYear] = useState<number>(new Date().getFullYear());
    const [selectedDate, setSelectedDate] = useState<string>('2025-03-31');

    // Fetch available dates
    const { data: availableDates, isLoading: datesLoading } = useAvailableDates();

    // Fetch new DepositAccount Opening
    const { data: depositOpening, isLoading: depositOpeningLoading } = useDepositOpeningSummary(
    selectedDate !== 'all' ? selectedDate : ''
);

    // Fetch all data
    const { data: homeKpi, isLoading: homeKpiLoading } = useHomeKpi({ branchCode, year });
    const { data: summary } = useBankingSummary({ branchCode });
    const { data: depositData } = useDepositAnalysis({ branchCode, year });
    const { data: loanData } = useLoanAnalysis({ branchCode, year });
    const { data: monthlyTrend, isLoading: trendLoading } = useMonthlyTrend({ year });
    const { data: customerSummary, isLoading: customerLoading } = useHomeCustomerSummary(selectedDate);

    // Set first available date as default when dates load
    useEffect(() => {
        if (availableDates && availableDates.length > 0 && !selectedDate) {
            setSelectedDate(availableDates[0]);
        }
    }, [availableDates]);

    // Update year when date changes
    useEffect(() => {
        if (selectedDate) {
            const yearFromDate = parseInt(selectedDate.split('-')[0]);
            setYear(yearFromDate);
        }
    }, [selectedDate]);

    // Calculate totals from summary with proper typing
    const totals: TotalsAccumulator | undefined = summary?.reduce<TotalsAccumulator>(
        (acc, curr) => ({
            totalLoans: (acc.totalLoans || 0) + (curr.totalLoanAmount || 0),
            totalDeposits: (acc.totalDeposits || 0) + (curr.totalDepositAmount || 0),
            totalLoanAccounts: (acc.totalLoanAccounts || 0) + (curr.totalLoanAccounts || 0),
            totalDepositAccounts: (acc.totalDepositAccounts || 0) + (curr.totalDepositAccounts || 0),
        }), 
        { totalLoans: 0, totalDeposits: 0, totalLoanAccounts: 0, totalDepositAccounts: 0 }
    );

    // Calculate average interest rates from HomeKpi
    const avgLoanRateValue = homeKpi?.avgLoanInterest || 0;
    const avgDepositRateValue = homeKpi?.avgDepositInterest || 0;

    // Calculate loan performance metrics from LoanAnalysis data
    const totalOverdue = loanData?.reduce((sum, item) => sum + (item.totalOverdueAmount || 0), 0) || 0;
    const totalOutstanding = loanData?.reduce((sum, item) => sum + (item.totalOutstanding || 0), 0) || 0;
    const overdueRatio = totalOutstanding > 0 ? (totalOverdue / totalOutstanding) * 100 : 0;

    // Calculate deposit metrics from DepositAnalysis data
    const totalDepositBalance = depositData?.reduce((sum, item) => sum + (item.totalBalance || 0), 0) || 0;
    const avgAccountSize = depositData?.length ? totalDepositBalance / depositData.length : 0;

    // Calculate Loan to Deposit Ratio
    const ldr = totals?.totalDeposits ? (totals.totalLoans / totals.totalDeposits) * 100 : 0;

    // Get customer metrics from HomeKpi
    const totalLoanCustomers = homeKpi?.totalLoanCustomers || 0;
    const totalDepositCustomers = homeKpi?.totalDepositCustomers || 0;
    const activeLoanAccounts = homeKpi?.activeLoanAccounts || 0;
    const activeDepositAccounts = homeKpi?.activeDepositAccounts || 0;

    return (
        <Box sx={{ p: 2 }}>
            <Container maxWidth="xl">
                {/* Header Section */}
                <Box sx={{ mb: 3 }}>
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#1a237e' }}>
                        Banking Dashboard
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                        Welcome back! Here's your bank's performance overview
                    </Typography>
                </Box>

                {/* Filters Section */}
                <Paper sx={{ p: 2, mb: 3 }}>
                    <Grid container spacing={2} alignItems="center">
                        {/* Branch Filter */}
                        <Grid size={{ xs: 12, md: 3 }}>
                            <FormControl fullWidth size="small">
                                <InputLabel>Branch</InputLabel>
                                <Select
                                    value={branchCode}
                                    label="Branch"
                                    onChange={(e) => setBranchCode(e.target.value)}
                                >
                                    <MenuItem value="">All Branches</MenuItem>
                                    <MenuItem value="BR001">Branch 001 - Downtown</MenuItem>
                                    <MenuItem value="BR002">Branch 002 - Uptown</MenuItem>
                                    <MenuItem value="BR003">Branch 003 - Central</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* AS ON DATE Dropdown */}
                        <Grid size={{ xs: 12, md: 3 }}>
                            <FormControl fullWidth size="small">
                                <InputLabel>As On Date</InputLabel>
                                <Select
                                    value={selectedDate}
                                    label="As On Date"
                                    onChange={(e) => setSelectedDate(e.target.value)}
                                >
                                    {datesLoading ? (
                                        <MenuItem disabled>Loading dates...</MenuItem>
                                    ) : availableDates?.map((date) => (
                                        <MenuItem key={date} value={date}>
                                            {date}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* Year Filter */}
                        <Grid size={{ xs: 12, md: 3 }}>
                            <TextField
                                fullWidth
                                label="Year"
                                type="number"
                                size="small"
                                value={year}
                                onChange={(e) => setYear(parseInt(e.target.value) || new Date().getFullYear())}
                                inputProps={{ min: 2020, max: 2030 }}
                            />
                        </Grid>
                    </Grid>
                </Paper>

                {/* Key Metrics Row 1 - Portfolio Size */}
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#1a237e' }}>
                    Portfolio Overview
                </Typography>
                <Grid container spacing={2} sx={{ mb: 3 }}>
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card sx={{ height: '100%', bgcolor: '#e3f2fd' }}>
                            <CardContent>
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Box>
                                        <Typography color="textSecondary" gutterBottom variant="body2">
                                            Total Loan Portfolio
                                        </Typography>
                                        <Typography variant="h5" component="div" fontWeight="bold" color="#1976d2">
                                            {formatCurrency(totals?.totalLoans)}
                                        </Typography>
                                        <Typography variant="caption" color="textSecondary">
                                            {formatNumber(totals?.totalLoanAccounts)} accounts
                                        </Typography>
                                    </Box>
                                    <Avatar sx={{ bgcolor: '#1976d2', width: 48, height: 48 }}>
                                        <AccountBalance />
                                    </Avatar>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card sx={{ height: '100%', bgcolor: '#e8f5e8' }}>
                            <CardContent>
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Box>
                                        <Typography color="textSecondary" gutterBottom variant="body2">
                                            Total Deposit Portfolio
                                        </Typography>
                                        <Typography variant="h5" component="div" fontWeight="bold" color="#4caf50">
                                            {formatCurrency(totals?.totalDeposits)}
                                        </Typography>
                                        <Typography variant="caption" color="textSecondary">
                                            {formatNumber(totals?.totalDepositAccounts)} accounts
                                        </Typography>
                                    </Box>
                                    <Avatar sx={{ bgcolor: '#4caf50', width: 48, height: 48 }}>
                                        <Savings />
                                    </Avatar>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card sx={{ height: '100%', bgcolor: '#fff3e0' }}>
                            <CardContent>
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Box>
                                        <Typography color="textSecondary" gutterBottom variant="body2">
                                            Net Position
                                        </Typography>
                                        <Typography variant="h5" component="div" fontWeight="bold" color="#ff9800">
                                            {formatCurrency((totals?.totalDeposits || 0) - (totals?.totalLoans || 0))}
                                        </Typography>
                                        <Typography variant="caption" color="textSecondary">
                                            Deposits - Loans
                                        </Typography>
                                    </Box>
                                    <Avatar sx={{ bgcolor: '#ff9800', width: 48, height: 48 }}>
                                        <AccountBalanceWallet />
                                    </Avatar>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card sx={{ height: '100%', bgcolor: '#f3e5f5' }}>
                            <CardContent>
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Box>
                                        <Typography color="textSecondary" gutterBottom variant="body2">
                                            Loan to Deposit Ratio
                                        </Typography>
                                        <Typography variant="h5" component="div" fontWeight="bold" color="#9c27b0">
                                            {ldr.toFixed(1)}%
                                        </Typography>
                                        <Typography variant="caption" color="textSecondary">
                                            {ldr > 100 ? 'High Risk' : ldr > 80 ? 'Moderate' : 'Healthy'}
                                        </Typography>
                                    </Box>
                                    <Avatar sx={{ bgcolor: '#9c27b0', width: 48, height: 48 }}>
                                        <Assessment />
                                    </Avatar>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                {/* Key Metrics Row 2 - Performance Indicators */}
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#1a237e' }}>
                    Performance Indicators
                </Typography>
                <Grid container spacing={2} sx={{ mb: 3 }}>
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card sx={{ height: '100%' }}>
                            <CardContent>
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Box>
                                        <Typography color="textSecondary" gutterBottom variant="body2">
                                            Avg Loan Interest Rate
                                        </Typography>
                                        <Typography variant="h5" component="div" fontWeight="bold" color="#f44336">
                                            {formatPercentage(avgLoanRateValue)}
                                        </Typography>
                                    </Box>
                                    <Avatar sx={{ bgcolor: '#f44336' }}>
                                        <TrendingUp />
                                    </Avatar>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card sx={{ height: '100%' }}>
                            <CardContent>
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Box>
                                        <Typography color="textSecondary" gutterBottom variant="body2">
                                            Avg Deposit Interest Rate
                                        </Typography>
                                        <Typography variant="h5" component="div" fontWeight="bold" color="#4caf50">
                                            {formatPercentage(avgDepositRateValue)}
                                        </Typography>
                                    </Box>
                                    <Avatar sx={{ bgcolor: '#4caf50' }}>
                                        <TrendingDown />
                                    </Avatar>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card sx={{ height: '100%', bgcolor: '#ffebee' }}>
                            <CardContent>
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Box>
                                        <Typography color="textSecondary" gutterBottom variant="body2">
                                            Overdue Amount
                                        </Typography>
                                        <Typography variant="h5" component="div" fontWeight="bold" color="#f44336">
                                            {formatCurrency(totalOverdue)}
                                        </Typography>
                                        <Typography variant="caption" color="textSecondary">
                                            {overdueRatio.toFixed(1)}% of portfolio
                                        </Typography>
                                    </Box>
                                    <Avatar sx={{ bgcolor: '#f44336' }}>
                                        <Warning />
                                    </Avatar>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card sx={{ height: '100%' }}>
                            <CardContent>
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Box>
                                        <Typography color="textSecondary" gutterBottom variant="body2">
                                            Average Account Size
                                        </Typography>
                                        <Typography variant="h5" component="div" fontWeight="bold">
                                            {formatCurrency(avgAccountSize)}
                                        </Typography>
                                    </Box>
                                    <Avatar sx={{ bgcolor: '#607d8b' }}>
                                        <AttachMoney />
                                    </Avatar>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                {/* Customer Summary from Stored Procedure */}
                <Typography variant="h6" sx={{ mt: 4, mb: 2, fontWeight: 600, color: '#1a237e' }}>
                    Customer Summary (as of {selectedDate})
                </Typography>
                <Grid container spacing={2} sx={{ mb: 4 }}>
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card sx={{ height: '100%', bgcolor: '#e3f2fd' }}>
                            <CardContent>
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Box>
                                        <Typography color="textSecondary" gutterBottom variant="body2">
                                            Total Deposit Customers
                                        </Typography>
                                        <Typography variant="h4" component="div" fontWeight="bold" color="#1976d2">
                                            {customerLoading ? '...' : formatNumber(customerSummary?.totalDepositCustomers)}
                                        </Typography>
                                    </Box>
                                    <Avatar sx={{ bgcolor: '#1976d2', width: 56, height: 56 }}>
                                        <People />
                                    </Avatar>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card sx={{ height: '100%', bgcolor: '#fff3e0' }}>
                            <CardContent>
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Box>
                                        <Typography color="textSecondary" gutterBottom variant="body2">
                                            Total Loan Customers
                                        </Typography>
                                        <Typography variant="h4" component="div" fontWeight="bold" color="#f57c00">
                                            {customerLoading ? '...' : formatNumber(customerSummary?.totalLoanCustomers)}
                                        </Typography>
                                    </Box>
                                    <Avatar sx={{ bgcolor: '#f57c00', width: 56, height: 56 }}>
                                        <AccountBalance />
                                    </Avatar>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card sx={{ height: '100%', bgcolor: '#e8f5e8' }}>
                            <CardContent>
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Box>
                                        <Typography color="textSecondary" gutterBottom variant="body2">
                                            Total Customers
                                        </Typography>
                                        <Typography variant="h4" component="div" fontWeight="bold" color="#4caf50">
                                            {customerLoading ? '...' : formatNumber(customerSummary?.totalCustomers)}
                                        </Typography>
                                        <Typography variant="caption" color="textSecondary">
                                            Deposit + Loan
                                        </Typography>
                                    </Box>
                                    <Avatar sx={{ bgcolor: '#4caf50', width: 56, height: 56 }}>
                                        <PeopleAlt />
                                    </Avatar>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card sx={{ height: '100%', bgcolor: '#ffebee' }}>
                            <CardContent>
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Box>
                                        <Typography color="textSecondary" gutterBottom variant="body2">
                                            NPA Customers
                                        </Typography>
                                        <Typography variant="h4" component="div" fontWeight="bold" color="#f44336">
                                            {customerLoading ? '...' : formatNumber(customerSummary?.npaCustomers)}
                                        </Typography>
                                        <Typography variant="caption" color="textSecondary">
                                            Non-Performing Assets
                                        </Typography>
                                    </Box>
                                    <Avatar sx={{ bgcolor: '#f44336', width: 56, height: 56 }}>
                                        <Warning />
                                    </Avatar>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>


                {/* Deposit Opening Summary Section */}
<Typography variant="h6" sx={{ mt: 4, mb: 2, fontWeight: 600, color: '#1a237e' }}>
    Deposit Opening Summary {selectedDate !== 'all' ? `(as of ${selectedDate})` : ''}
</Typography>

{selectedDate === 'all' ? (
    <Paper sx={{ p: 3, mb: 4, bgcolor: '#f5f5f5', textAlign: 'center' }}>
        <Typography variant="body1" color="textSecondary">
            Please select a specific date to view deposit opening summary.
        </Typography>
    </Paper>
) : (
    <Grid container spacing={2} sx={{ mb: 4 }}>
        {/* Last 30 Days Opening */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ height: '100%', bgcolor: '#e3f2fd' }}>
                <CardContent>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Box>
                            <Typography color="textSecondary" gutterBottom variant="body2">
                                New Accounts (Last 30 Days)
                            </Typography>
                            <Typography variant="h4" component="div" fontWeight="bold" color="#1976d2">
                                {depositOpeningLoading ? '...' : formatNumber(depositOpening?.totalDepositOpenLast30Days)}
                            </Typography>
                        </Box>
                        <Avatar sx={{ bgcolor: '#1976d2', width: 56, height: 56 }}>
                            <CalendarToday />
                        </Avatar>
                    </Stack>
                </CardContent>
            </Card>
        </Grid>

        {/* Total Active Accounts */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ height: '100%', bgcolor: '#c8e6c9' }}>
                <CardContent>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Box>
                            <Typography color="textSecondary" gutterBottom variant="body2">
                                Total Active Accounts
                            </Typography>
                            <Typography variant="h4" component="div" fontWeight="bold" color="#2e7d32">
                                {depositOpeningLoading ? '...' : formatNumber(depositOpening?.totalDepositAccountInBank)}
                            </Typography>
                        </Box>
                        <Avatar sx={{ bgcolor: '#2e7d32', width: 56, height: 56 }}>
                            <AccountBalance />
                        </Avatar>
                    </Stack>
                </CardContent>
            </Card>
        </Grid>

        {/* Total Deposit Amount */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ height: '100%', bgcolor: '#fff3e0' }}>
                <CardContent>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Box>
                            <Typography color="textSecondary" gutterBottom variant="body2">
                                Total Deposit Amount
                            </Typography>
                            <Typography variant="h4" component="div" fontWeight="bold" color="#ed6c02">
                                {depositOpeningLoading ? '...' : formatCurrency(depositOpening?.totalDepositAmount)}
                            </Typography>
                        </Box>
                        <Avatar sx={{ bgcolor: '#ed6c02', width: 56, height: 56 }}>
                            <AttachMoney />
                        </Avatar>
                    </Stack>
                </CardContent>
            </Card>
        </Grid>

        {/* Opening Percentage */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ height: '100%', bgcolor: '#e1f5fe' }}>
                <CardContent>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Box>
                            <Typography color="textSecondary" gutterBottom variant="body2">
                                Opening Percentage
                            </Typography>
                            <Typography variant="h4" component="div" fontWeight="bold" color="#0288d1">
                                {depositOpeningLoading ? '...' : `${(depositOpening?.openingPercentage || 0).toFixed(2)}%`}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                                New accounts vs Total
                            </Typography>
                        </Box>
                        <Avatar sx={{ bgcolor: '#0288d1', width: 56, height: 56 }}>
                            <Percent />
                        </Avatar>
                    </Stack>
                </CardContent>
            </Card>
        </Grid>
    </Grid>
)}

                {/* Key Metrics Row 3 - Customer Metrics from HomeKpi */}
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#1a237e' }}>
                    Customer Metrics
                </Typography>
                <Grid container spacing={2} sx={{ mb: 4 }}>
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card sx={{ height: '100%' }}>
                            <CardContent>
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Box>
                                        <Typography color="textSecondary" gutterBottom variant="body2">
                                            Total Loan Customers
                                        </Typography>
                                        <Typography variant="h5" component="div" fontWeight="bold">
                                            {formatNumber(totalLoanCustomers)}
                                        </Typography>
                                    </Box>
                                    <Avatar sx={{ bgcolor: '#7b1fa2' }}>
                                        <People />
                                    </Avatar>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card sx={{ height: '100%' }}>
                            <CardContent>
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Box>
                                        <Typography color="textSecondary" gutterBottom variant="body2">
                                            Total Deposit Customers
                                        </Typography>
                                        <Typography variant="h5" component="div" fontWeight="bold">
                                            {formatNumber(totalDepositCustomers)}
                                        </Typography>
                                    </Box>
                                    <Avatar sx={{ bgcolor: '#388e3c' }}>
                                        <People />
                                    </Avatar>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card sx={{ height: '100%' }}>
                            <CardContent>
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Box>
                                        <Typography color="textSecondary" gutterBottom variant="body2">
                                            Active Loan Accounts
                                        </Typography>
                                        <Typography variant="h5" component="div" fontWeight="bold">
                                            {formatNumber(activeLoanAccounts)}
                                        </Typography>
                                    </Box>
                                    <Avatar sx={{ bgcolor: '#0288d1' }}>
                                        <TrendingFlat />
                                    </Avatar>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card sx={{ height: '100%' }}>
                            <CardContent>
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Box>
                                        <Typography color="textSecondary" gutterBottom variant="body2">
                                            Active Deposit Accounts
                                        </Typography>
                                        <Typography variant="h5" component="div" fontWeight="bold">
                                            {formatNumber(activeDepositAccounts)}
                                        </Typography>
                                    </Box>
                                    <Avatar sx={{ bgcolor: '#ffb300' }}>
                                        <TrendingFlat />
                                    </Avatar>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                {/* Monthly Trends Chart */}
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#1a237e' }}>
                    Monthly Trends
                </Typography>
                <MonthlyTrendChart data={monthlyTrend} isLoading={trendLoading} />
            </Container>
        </Box>
    );
};

export default Home;