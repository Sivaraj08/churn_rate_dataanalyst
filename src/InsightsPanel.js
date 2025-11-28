import React from 'react';
import { Box, Typography } from '@mui/material';

const InsightsPanel = ({ insight }) => {
  return (
    <Box>
      <Typography variant="h6" color="primary">Insights</Typography>
      <Typography>{insight.insight1}</Typography>
      <Typography>{insight.insight2}</Typography>
      <Typography>{insight.insight3}</Typography>
      <Typography>{insight.insight5}</Typography>
    </Box>
  );
};

export default InsightsPanel;
