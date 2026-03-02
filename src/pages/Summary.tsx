import React, { useState } from 'react';
import {
    Box, Container, Grid, Paper,
    Typography, FormControl, InputLabel,
    Select, MenuItem, Card, CardContent,
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Chip
} from '@mui/material';
import { useBankingSummary, useMonthlyTrend } from '../hooks/useDashboardData';
import { formatCurrency, formatPercentage } from '../utils/formatters';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';

// Define types for the pie chart data
interface PieDataItem {
    name: string;
    value: number;
}

// Define types for the bar chart data
interface BarDataItem {
    name: string;
    Loans: number;
    Deposits: number;
}

const Summary: React.FC = () => {
    const [branchCode, setBranchCode] = useState<string>('');
    const [year, setYear] = useState<number>(new Date().getFullYear());

    const { data: summary, isLoading: summaryLoading } = useBankingSummary({ branchCode });
    const { data: monthlyTrend, isLoading: trendLoading } = useMonthlyTrend({ year });

    // Calculate totals
    const totals = summary?.reduce((acc, curr) => ({
        totalLoanAccounts: (acc.totalLoanAccounts || 0) + (curr.totalLoanAccounts || 0),
        totalLoanAmount: (acc.totalLoanAmount || 0) + (curr.totalLoanAmount || 0),
        totalDepositAccounts: (acc.totalDepositAccounts || 0) + (curr.totalDepositAccounts || 0),
        totalDepositAmount: (acc.totalDepositAmount || 0) + (curr.totalDepositAmount || 0),
        netPosition: (acc.netPosition || 0) + (curr.netPosition || 0),
    }), { totalLoanAccounts: 0, totalLoanAmount: 0, totalDepositAccounts: 0, totalDepositAmount: 0, netPosition: 0 });

    // Prepare data for pie chart
    const pieData: PieDataItem[] = [
        { name: 'Total Loans', value: totals?.totalLoanAmount || 0 },
        { name: 'Total Deposits', value: totals?.totalDepositAmount || 0 },
    ];

    const COLORS = ['#f44336', '#4caf50'];

    // Prepare data for bar chart
    const barData: BarDataItem[] = summary?.map(item => ({
        name: item.branchCode || 'All',
        Loans: item.totalLoanAmount || 0,
        Deposits: item.totalDepositAmount || 0,
    })) || [];

    // Custom label for pie chart with proper typing
    const renderCustomizedLabel = (props: any) => {
        const { name, percent } = props;
        const percentage = percent ? (percent * 100).toFixed(0) : '0';
        return `${name}: ${percentage}%`;
    };

    // Custom tooltip formatter with proper typing
    const formatTooltipValue = (value: any) => {
        if (typeof value === 'number') {
            return formatCurrency(value);
        }
        return String(value);
    };

    // Custom Y-axis formatter
    const formatYAxis = (value: any) => {
        if (typeof value === 'number') {
            if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
            if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
            if (value >= 1000) return `₹${(value / 1000).toFixed(1)}K`;
            return `₹${value}`;
        }
        return String(value);
    };

    return (
        <Box sx={{ p: 3 }}>
            <Container maxWidth="xl">
                <Box sx={{ mb: 4 }}>
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                        Banking Summary
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                        Comprehensive overview of all banking activities
                    </Typography>
                </Box>

                <Paper sx={{ p: 3, mb: 3 }}>
                    <Grid container spacing={3}>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormControl fullWidth>
                                <InputLabel>Branch</InputLabel>
                                <Select
                                    value={branchCode}
                                    label="Branch"
                                    onChange={(e) => setBranchCode(e.target.value)}
                                >
                                    <MenuItem value="">All Branches</MenuItem>
                                    <MenuItem value="BR001">Branch 001</MenuItem>
                                    <MenuItem value="BR002">Branch 002</MenuItem>
                                    <MenuItem value="BR003">Branch 003</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormControl fullWidth>
                                <InputLabel>Year</InputLabel>
                                <Select
                                    value={year}
                                    label="Year"
                                    onChange={(e) => setYear(e.target.value as number)}
                                >
                                    <MenuItem value={2024}>2024</MenuItem>
                                    <MenuItem value={2023}>2023</MenuItem>
                                    <MenuItem value={2022}>2022</MenuItem>
                                    <MenuItem value={2021}>2021</MenuItem>
                                    <MenuItem value={2020}>2020</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>
                </Paper>

                {/* Summary Cards */}
                <Grid container spacing={3} sx={{ mb: 3 }}>
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card sx={{ height: '100%' }}>
                            <CardContent>
                                <Typography color="textSecondary" gutterBottom variant="body2">
                                    Total Loan Accounts
                                </Typography>
                                <Typography variant="h5" component="div" fontWeight="bold">
                                    {totals?.totalLoanAccounts?.toLocaleString() || '0'}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card sx={{ height: '100%', bgcolor: '#ffebee' }}>
                            <CardContent>
                                <Typography color="textSecondary" gutterBottom variant="body2">
                                    Total Loan Amount
                                </Typography>
                                <Typography variant="h5" component="div" fontWeight="bold" color="#f44336">
                                    {formatCurrency(totals?.totalLoanAmount)}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card sx={{ height: '100%' }}>
                            <CardContent>
                                <Typography color="textSecondary" gutterBottom variant="body2">
                                    Total Deposit Accounts
                                </Typography>
                                <Typography variant="h5" component="div" fontWeight="bold">
                                    {totals?.totalDepositAccounts?.toLocaleString() || '0'}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card sx={{ height: '100%', bgcolor: '#e8f5e8' }}>
                            <CardContent>
                                <Typography color="textSecondary" gutterBottom variant="body2">
                                    Total Deposit Amount
                                </Typography>
                                <Typography variant="h5" component="div" fontWeight="bold" color="#4caf50">
                                    {formatCurrency(totals?.totalDepositAmount)}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                {/* Charts */}
                <Grid container spacing={3} sx={{ mb: 3 }}>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Paper sx={{ p: 3 }}>
                            <Typography variant="h6" gutterBottom>
                                Loan vs Deposit Distribution
                            </Typography>
                            <Box sx={{ height: 300, display: 'flex', justifyContent: 'center' }}>
                                {pieData[0].value === 0 && pieData[1].value === 0 ? (
                                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                        <Typography color="textSecondary">No data available</Typography>
                                    </Box>
                                ) : (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={pieData}
                                                cx="50%"
                                                cy="50%"
                                                labelLine={false}
                                                label={renderCustomizedLabel}
                                                outerRadius={80}
                                                fill="#8884d8"
                                                dataKey="value"
                                            >
                                                {pieData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                ))}
                                            </Pie>
                                            <Tooltip formatter={formatTooltipValue} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                )}
                            </Box>
                        </Paper>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Paper sx={{ p: 3 }}>
                            <Typography variant="h6" gutterBottom>
                                Branch Comparison
                            </Typography>
                            <Box sx={{ height: 300 }}>
                                {barData.length === 0 ? (
                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                                        <Typography color="textSecondary">No data available</Typography>
                                    </Box>
                                ) : (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={barData}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="name" />
                                            <YAxis tickFormatter={formatYAxis} />
                                            <Tooltip formatter={formatTooltipValue} />
                                            <Legend />
                                            <Bar dataKey="Deposits" fill="#4caf50" />
                                            <Bar dataKey="Loans" fill="#f44336" />
                                        </BarChart>
                                    </ResponsiveContainer>
                                )}
                            </Box>
                        </Paper>
                    </Grid>
                </Grid>

                {/* Summary Table */}
                <Paper sx={{ width: '100%', overflow: 'hidden' }}>
                    <Typography variant="h6" sx={{ p: 2, pb: 0 }}>
                        Detailed Branch Summary
                    </Typography>
                    <TableContainer sx={{ maxHeight: 400 }}>
                        <Table stickyHeader>
                            <TableHead>
                                <TableRow>
                                    <TableCell sx={{ fontWeight: 'bold', bgcolor: '#f5f5f5' }}>Branch Code</TableCell>
                                    <TableCell align="right" sx={{ fontWeight: 'bold', bgcolor: '#f5f5f5' }}>Loan Accounts</TableCell>
                                    <TableCell align="right" sx={{ fontWeight: 'bold', bgcolor: '#f5f5f5' }}>Loan Amount</TableCell>
                                    <TableCell align="right" sx={{ fontWeight: 'bold', bgcolor: '#f5f5f5' }}>Deposit Accounts</TableCell>
                                    <TableCell align="right" sx={{ fontWeight: 'bold', bgcolor: '#f5f5f5' }}>Deposit Amount</TableCell>
                                    <TableCell align="right" sx={{ fontWeight: 'bold', bgcolor: '#f5f5f5' }}>Net Position</TableCell>
                                    <TableCell align="right" sx={{ fontWeight: 'bold', bgcolor: '#f5f5f5' }}>L/D Ratio</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {summaryLoading ? (
                                    <TableRow>
                                        <TableCell colSpan={7} align="center" sx={{ py: 3 }}>
                                            <Typography>Loading...</Typography>
                                        </TableCell>
                                    </TableRow>
                                ) : !summary || summary.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={7} align="center" sx={{ py: 3 }}>
                                            <Typography color="textSecondary">No data available</Typography>
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    summary.map((row, index) => (
                                        <TableRow key={index} hover>
                                            <TableCell>{row.branchCode || 'All Branches'}</TableCell>
                                            <TableCell align="right">{row.totalLoanAccounts?.toLocaleString() || '0'}</TableCell>
                                            <TableCell align="right">{formatCurrency(row.totalLoanAmount)}</TableCell>
                                            <TableCell align="right">{row.totalDepositAccounts?.toLocaleString() || '0'}</TableCell>
                                            <TableCell align="right">{formatCurrency(row.totalDepositAmount)}</TableCell>
                                            <TableCell 
                                                align="right" 
                                                sx={{ 
                                                    color: (row.netPosition || 0) >= 0 ? 'success.main' : 'error.main',
                                                    fontWeight: 'bold'
                                                }}
                                            >
                                                {formatCurrency(row.netPosition)}
                                            </TableCell>
                                            <TableCell align="right">
                                                <Chip
                                                    label={formatPercentage(row.loanDepositRatio)}
                                                    color={row.loanDepositRatio && row.loanDepositRatio > 100 ? 'error' : 'success'}
                                                    size="small"
                                                    variant="outlined"
                                                />
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Paper>

                {/* Net Position Summary */}
                <Paper sx={{ p: 3, mt: 3 }}>
                    <Typography variant="h6" gutterBottom>
                        Overall Net Position
                    </Typography>
                    <Grid container spacing={3}>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <Box sx={{ textAlign: 'center' }}>
                                <Typography variant="subtitle2" color="textSecondary">
                                    Total Loans
                                </Typography>
                                <Typography variant="h5" color="#f44336" fontWeight="bold">
                                    {formatCurrency(totals?.totalLoanAmount)}
                                </Typography>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <Box sx={{ textAlign: 'center' }}>
                                <Typography variant="subtitle2" color="textSecondary">
                                    Total Deposits
                                </Typography>
                                <Typography variant="h5" color="#4caf50" fontWeight="bold">
                                    {formatCurrency(totals?.totalDepositAmount)}
                                </Typography>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <Box sx={{ textAlign: 'center' }}>
                                <Typography variant="subtitle2" color="textSecondary">
                                    Net Position
                                </Typography>
                                <Typography 
                                    variant="h5" 
                                    fontWeight="bold"
                                    sx={{ 
                                        color: (totals?.netPosition || 0) >= 0 ? '#4caf50' : '#f44336'
                                    }}
                                >
                                    {formatCurrency(totals?.netPosition)}
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Paper>
            </Container>
        </Box>
    );
};

export default Summary;