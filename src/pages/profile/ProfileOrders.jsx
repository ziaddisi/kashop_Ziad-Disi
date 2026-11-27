import React from 'react';
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
} from '@mui/material';

import useOrders from '../../hooks/useOrders';

export default function ProfileOrders() {
  const { data, isLoading, isError, error } = useOrders();

  if (isLoading) {
    return <CircularProgress />;
  }

  if (isError) {
    return (
      <Alert severity="error">
        {error?.response?.data?.message || error.message}
      </Alert>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5">
        Orders API Test
      </Typography>

      <pre
        style={{
          direction: 'ltr',
          textAlign: 'left',
          overflowX: 'auto',
          whiteSpace: 'pre-wrap',
        }}
      >
        {JSON.stringify(data, null, 2)}
      </pre>
    </Box>
  );
}