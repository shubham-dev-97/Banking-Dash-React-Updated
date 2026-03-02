import React, { useState } from 'react';
import {
    Box, Container, Paper, Grid,
    FormControl, InputLabel, Select, MenuItem, TextField,
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Chip, Typography, IconButton,
    Collapse, Card, CardContent, Button
} from '@mui/material';
import {
    Refresh as RefreshIcon,
    ExpandMore as ExpandMoreIcon,
    ExpandLess as ExpandLessIcon,
    Download as DownloadIcon
} from '@mui/icons-material';
import { useLoanAnalysis } from '../hooks/useDashboardData';
import { formatCurrency, formatPercentage } from '../utils/formatters';

const Loan: React.FC = () => {
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState({
        branchCode: '',
        schemeCode: '',
        purpose: '',
        segment: '',
        accountStatus: '',
        year: new Date().getFullYear(),
    });

    const { data, isLoading, refetch } = useLoanAnalysis(filters);

    const handleFilterChange = (field: string, value: any) => {
        setFilters(prev => ({ ...prev, [field]: value }));
    };

    const handleRefresh = () => {
        refetch();
    };

    const handleExport = () => {
        console.log('Exporting data...');
    };

    const getStatusColor = (status: string | undefined) => {
        switch(status) {
            case 'ACTIVE': return 'success';
            case 'OVERDUE': return 'error';
            case 'CLOSED': return 'default';
            default: return 'default';
        }
    };

    return (
        <Box sx={{ p: 3 }}>
            <Container maxWidth="xl">
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Box>
                        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                            Loan Analysis
                        </Typography>
                        <Typography variant="body1" color="textSecondary">
                            Detailed view of all loan accounts and their performance
                        </Typography>
                    </Box>
                    <Box>
                        <Button 
                            variant="outlined" 
                            startIcon={<DownloadIcon />}
                            onClick={handleExport}
                            sx={{ mr: 1 }}
                        >
                            Export
                        </Button>
                        <Button 
                            variant="outlined" 
                            startIcon={<RefreshIcon />}
                            onClick={handleRefresh}
                        >
                            Refresh
                        </Button>
                    </Box>
                </Box>
                
                <Card sx={{ mb: 3 }}>
                    <CardContent>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="h6">
                                Filters
                            </Typography>
                            <IconButton onClick={() => setShowFilters(!showFilters)}>
                                {showFilters ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                            </IconButton>
                        </Box>
                        <Collapse in={showFilters}>
                            <Grid container spacing={2} sx={{ mt: 2 }}>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormControl fullWidth>
                                        <InputLabel>Branch</InputLabel>
                                        <Select
                                            value={filters.branchCode}
                                            label="Branch"
                                            onChange={(e) => handleFilterChange('branchCode', e.target.value)}
                                        >
                                            <MenuItem value="">All Branches</MenuItem>
                                            <MenuItem value="BR001">Branch 001</MenuItem>
                                            <MenuItem value="BR002">Branch 002</MenuItem>
                                        </Select>
                                    </FormControl>
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <TextField
                                        fullWidth
                                        label="Scheme Code"
                                        value={filters.schemeCode}
                                        onChange={(e) => handleFilterChange('schemeCode', e.target.value)}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <TextField
                                        fullWidth
                                        label="Purpose"
                                        value={filters.purpose}
                                        onChange={(e) => handleFilterChange('purpose', e.target.value)}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <TextField
                                        fullWidth
                                        label="Segment"
                                        value={filters.segment}
                                        onChange={(e) => handleFilterChange('segment', e.target.value)}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormControl fullWidth>
                                        <InputLabel>Status</InputLabel>
                                        <Select
                                            value={filters.accountStatus}
                                            label="Status"
                                            onChange={(e) => handleFilterChange('accountStatus', e.target.value)}
                                        >
                                            <MenuItem value="">All</MenuItem>
                                            <MenuItem value="ACTIVE">Active</MenuItem>
                                            <MenuItem value="OVERDUE">Overdue</MenuItem>
                                            <MenuItem value="CLOSED">Closed</MenuItem>
                                        </Select>
                                    </FormControl>
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <TextField
                                        fullWidth
                                        label="Year"
                                        type="number"
                                        value={filters.year}
                                        onChange={(e) => handleFilterChange('year', parseInt(e.target.value) || new Date().getFullYear())}
                                    />
                                </Grid>
                            </Grid>
                        </Collapse>
                    </CardContent>
                </Card>

                <Paper sx={{ width: '100%', overflow: 'hidden' }}>
                    <TableContainer sx={{ maxHeight: 600 }}>
                        <Table stickyHeader>
                            <TableHead>
                                <TableRow>
                                    <TableCell sx={{ fontWeight: 'bold', bgcolor: '#f5f5f5' }}>Branch</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold', bgcolor: '#f5f5f5' }}>Scheme</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold', bgcolor: '#f5f5f5' }}>Purpose</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold', bgcolor: '#f5f5f5' }}>Segment</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold', bgcolor: '#f5f5f5' }} align="right">Count</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold', bgcolor: '#f5f5f5' }} align="right">Sanctioned</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold', bgcolor: '#f5f5f5' }} align="right">Outstanding</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold', bgcolor: '#f5f5f5' }} align="right">Overdue</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold', bgcolor: '#f5f5f5' }} align="right">Avg Rate</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold', bgcolor: '#f5f5f5' }}>Status</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {isLoading ? (
                                    <TableRow>
                                        <TableCell colSpan={10} align="center" sx={{ py: 3 }}>
                                            <Typography>Loading...</Typography>
                                        </TableCell>
                                    </TableRow>
                                ) : !data || data.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={10} align="center" sx={{ py: 3 }}>
                                            <Typography color="textSecondary">No data available</Typography>
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    data.map((row, index) => (
                                        <TableRow key={index} hover>
                                            <TableCell>{row.branchCode || '-'}</TableCell>
                                            <TableCell>{row.loanSchemeCode || '-'}</TableCell>
                                            <TableCell>{row.purpose || '-'}</TableCell>
                                            <TableCell>{row.segment || '-'}</TableCell>
                                            <TableCell align="right">{row.loanCount?.toLocaleString()}</TableCell>
                                            <TableCell align="right">{formatCurrency(row.totalSanctionAmount)}</TableCell>
                                            <TableCell align="right">{formatCurrency(row.totalOutstanding)}</TableCell>
                                            <TableCell align="right" sx={{ color: row.totalOverdueAmount ? 'error.main' : 'inherit' }}>
                                                {formatCurrency(row.totalOverdueAmount)}
                                            </TableCell>
                                            <TableCell align="right">{formatPercentage(row.avgInterestRate)}</TableCell>
                                            <TableCell>
                                                <Chip 
                                                    label={row.accountStatus || 'Unknown'} 
                                                    color={getStatusColor(row.accountStatus)}
                                                    size="small"
                                                />
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Paper>
            </Container>
        </Box>
    );
};

export default Loan;