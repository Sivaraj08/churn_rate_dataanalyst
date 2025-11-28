import React, { useState, useEffect } from 'react';
import { Container, Typography, Grid, TextField, Box, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import axios from 'axios';
import ChurnTable from './ChurnTable';
import ChurnPredictionChart from './ChurnPredictionChart';
import InsightsPanel from './InsightsPanel';
import NetworkIssuesMap from './NetworkIssuesMap';
import UserDataUsageChart from './UserDataUsageChart';

const App = () => {
  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [insight, setInsight] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGraph, setSelectedGraph] = useState('churn');
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/customers')
      .then((response) => {
        setCustomers(response.data);
        setFilteredCustomers(response.data);
      })
      .catch((error) => console.log('Error fetching customers', error));

    axios.get('http://localhost:5000/api/insights')
      .then((response) => setInsight(response.data))
      .catch((error) => console.log('Error fetching insights', error));
  }, []);

  const handleSearchChange = (event) => {
    const query = event.target.value;
    setSearchQuery(query);
    filterCustomers(query);
  };

  const handleGraphChange = (event) => {
    setSelectedGraph(event.target.value);
  };

  const handleCustomerSelect = (event) => {
    const customerId = event.target.value;
    const customer = customers.find((c) => c.customer_id === customerId);
    setSelectedCustomer(customer);
  };

  const filterCustomers = (query) => {
    let filtered = customers.filter((customer) => {
      return (
        customer.customer_id.toString().toLowerCase().includes(query.toLowerCase()) ||
        customer.data_usage.toString().includes(query) ||
        customer.network_issues.toString().includes(query)
      );
    });
    setFilteredCustomers(filtered);
  };

  return (
    <Container>
      <Typography variant="h4" color="primary" gutterBottom>
        Admin Portal
      </Typography>

      {/* Search Bar */}
      <Box mb={3}>
        <TextField
          label="Search by Customer ID, Network Issues"
          variant="outlined"
          fullWidth
          value={searchQuery}
          onChange={handleSearchChange}
        />
      </Box>

      {/* Graph Type Dropdown */}
      <Box mb={3}>
        <FormControl fullWidth>
          <InputLabel>Select Graph Type</InputLabel>
          <Select
            value={selectedGraph}
            label="Select Graph Type"
            onChange={handleGraphChange}
          >
            <MenuItem value="churn">Churn Graph</MenuItem>
            <MenuItem value="network-issues">Network Issues by City (Scatter Plot)</MenuItem>
            <MenuItem value="user-usage">Data Usage for Specific User (Line Graph)</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Customer Selection for Data Usage Line Chart */}
      {selectedGraph === "user-usage" && (
        <Box mb={3}>
          <FormControl fullWidth>
            <InputLabel>Select Customer</InputLabel>
            <Select
              value={selectedCustomer ? selectedCustomer.customer_id : ""}
              label="Select Customer"
              onChange={handleCustomerSelect}
            >
              {filteredCustomers.map((customer) => (
                <MenuItem key={customer.customer_id} value={customer.customer_id}>
                  {customer.customer_id}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      )}

      {/* Insights Panel */}
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <InsightsPanel insight={insight} />
        </Grid>
      </Grid>

      {/* Render selected graph */}
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          {selectedGraph === "churn" && <ChurnPredictionChart data={filteredCustomers} />}
          {selectedGraph === "network-issues" && <NetworkIssuesMap data={filteredCustomers} />}
          {selectedGraph === "user-usage" && selectedCustomer && <UserDataUsageChart customer={selectedCustomer} />}
        </Grid>
        <Grid item xs={12} sm={6}>
          <ChurnTable customers={filteredCustomers} />
        </Grid>
      </Grid>
    </Container>
  );
};

export default App;
