import React from 'react';
import { Grid, Paper, Typography, Box, CircularProgress } from '@mui/material';
import { AccountBalance, People, TrendingUp, Savings } from '@mui/icons-material';
import { HomeKpi } from '../../types';
import { formatCurrency, formatNumber, formatPercentage } from '../../utils/formatters';

interface KpiCardsProps {
    data?: HomeKpi;
    isLoading: boolean;
}

const KpiCards: React.FC<KpiCardsProps> = ({ data, isLoading }) => {
    if (isLoading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (!data) {
        return (
            <Box sx={{ p: 3, textAlign: 'center' }}>
                <Typography color="textSecondary">No data available</Typography>
            </Box>
        );
    }

    const kpiData = [
        {
            title: 'Total Deposits',
            value: formatCurrency(data.totalDepositBalance),
            icon: <Savings sx={{ fontSize: 40 }} />,
            bgColor: '#e8f5e8',
            iconColor: '#4caf50',
            subtitle: `${formatNumber(data.totalDepositAccounts)} accounts`,
        },
        {
            title: 'Total Loans',
            value: formatCurrency(data.totalLoanOutstanding),
            icon: <AccountBalance sx={{ fontSize: 40 }} />,
            bgColor: '#ffebee',
            iconColor: '#f44336',
            subtitle: `${formatNumber(data.totalLoanAccounts)} accounts`,
        },
        {
            title: 'Deposit Customers',
            value: formatNumber(data.totalDepositCustomers),
            icon: <People sx={{ fontSize: 40 }} />,
            bgColor: '#e3f2fd',
            iconColor: '#2196f3',
        },
        {
            title: 'Loan Customers',
            value: formatNumber(data.totalLoanCustomers),
            icon: <People sx={{ fontSize: 40 }} />,
            bgColor: '#fff3e0',
            iconColor: '#ff9800',
        },
        {
            title: 'Avg Deposit Rate',
            value: formatPercentage(data.avgDepositInterest),
            icon: <TrendingUp sx={{ fontSize: 40 }} />,
            bgColor: '#f3e5f5',
            iconColor: '#9c27b0',
        },
        {
            title: 'Avg Loan Rate',
            value: formatPercentage(data.avgLoanInterest),
            icon: <TrendingUp sx={{ fontSize: 40 }} />,
            bgColor: '#fce4ec',
            iconColor: '#e91e63',
        },
    ];

    return (
        <Grid container spacing={3}>
            {kpiData.map((kpi, index) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                    // Inside the KpiCards component, update the Paper styling:
<Paper
    elevation={1} // Reduced from 2
    sx={{
        p: 2, // Reduced from 3
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        bgcolor: kpi.bgColor,
        borderRadius: 2,
        transition: 'transform 0.2s',
        '&:hover': {
            transform: 'scale(1.02)',
            cursor: 'pointer'
        }
    }}
>
    <Box>
        <Typography variant="body2" color="textSecondary" gutterBottom> {/* Smaller text */}
            {kpi.title}
        </Typography>
        <Typography variant="h6" fontWeight="bold"> {/* Changed from h5 to h6 */}
            {kpi.value}
        </Typography>
        {kpi.subtitle && (
            <Typography variant="caption" color="textSecondary">
                {kpi.subtitle}
            </Typography>
        )}
    </Box>
    <Box sx={{ color: kpi.iconColor, '& svg': { fontSize: 32 } }}> {/* Smaller icons */}
        {kpi.icon}
    </Box>
</Paper>
                </Grid>
            ))}
        </Grid>
    );
};

export default KpiCards;