import React from 'react';
import {
    Paper, Typography, Table, TableBody, TableCell,
    TableContainer, TableHead, TableRow, Chip, Box,
    CircularProgress
} from '@mui/material';
import { BankingSummary } from '../../types';
import { formatCurrency, formatPercentage } from '../../utils/formatters';

interface BankingSummaryProps {
    data?: BankingSummary[];
    isLoading: boolean;
}

const BankingSummaryTable: React.FC<BankingSummaryProps> = ({ data, isLoading }) => {
    if (isLoading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (!data || data.length === 0) {
        return (
            <Box sx={{ p: 3, textAlign: 'center' }}>
                <Typography color="textSecondary">No summary data available</Typography>
            </Box>
        );
    }

    const calculateTotal = (key: keyof BankingSummary): number => {
        return data.reduce((sum, item) => sum + (item[key] as number || 0), 0);
    };

    const totals: Partial<BankingSummary> = {
        branchCode: 'TOTAL',
        totalLoanAccounts: calculateTotal('totalLoanAccounts'),
        totalLoanAmount: calculateTotal('totalLoanAmount'),
        totalDepositAccounts: calculateTotal('totalDepositAccounts'),
        totalDepositAmount: calculateTotal('totalDepositAmount'),
        netPosition: calculateTotal('netPosition'),
    };

    return (
        <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
                Banking Summary by Branch
            </Typography>
            <TableContainer sx={{ maxHeight: 400 }}>
                <Table stickyHeader>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Branch Code</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>Loan Accounts</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>Loan Amount</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>Deposit Accounts</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>Deposit Amount</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>Net Position</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>L/D Ratio</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data.map((row, index) => (
                            <TableRow key={index} hover>
                                <TableCell>{row.branchCode || 'All Branches'}</TableCell>
                                <TableCell align="right">{row.totalLoanAccounts?.toLocaleString()}</TableCell>
                                <TableCell align="right">{formatCurrency(row.totalLoanAmount)}</TableCell>
                                <TableCell align="right">{row.totalDepositAccounts?.toLocaleString()}</TableCell>
                                <TableCell align="right">{formatCurrency(row.totalDepositAmount)}</TableCell>
                                <TableCell align="right" sx={{ 
                                    color: (row.netPosition || 0) >= 0 ? 'success.main' : 'error.main',
                                    fontWeight: 'bold'
                                }}>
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
                        ))}
                        {/* Totals Row */}
                        <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                            <TableCell sx={{ fontWeight: 'bold' }}>TOTAL</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>{totals.totalLoanAccounts?.toLocaleString()}</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>{formatCurrency(totals.totalLoanAmount)}</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>{totals.totalDepositAccounts?.toLocaleString()}</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>{formatCurrency(totals.totalDepositAmount)}</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>{formatCurrency(totals.netPosition)}</TableCell>
                            <TableCell align="right">-</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
};

export default BankingSummaryTable;