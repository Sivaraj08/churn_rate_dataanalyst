import React from 'react';
import { Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';

const ChurnTable = ({ customers }) => {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Customer ID</TableCell>
          <TableCell>City</TableCell>
          <TableCell>Churn</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {customers.map((customer) => (
          <TableRow key={customer.customer_id}>
            <TableCell>{customer.customer_id}</TableCell>
            <TableCell>{customer.city}</TableCell>
            <TableCell>{customer.churn}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default ChurnTable;
