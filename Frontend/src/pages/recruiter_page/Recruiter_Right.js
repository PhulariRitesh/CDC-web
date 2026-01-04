import * as React from 'react';
import { Box, Stack } from '@mui/material';
import { useEffect, useState } from 'react';

export default function Recruiter() {
  const [companyName, setCompanyName] = useState('Company Name');

  useEffect(() => {
    const name = localStorage.getItem('companyName');
    if (name) {
      setCompanyName(name);
    }
  }, []);

  return (
    <>
      <Stack direction={'column'} mt={-60}>
        <Box component={'span'} style={{position:'relative', marginLeft:'49rem', width:'max-content', fontFamily:'poppins', fontSize:'4rem'}}>
          Welcome
        </Box>
        <br/>
        <Box component={'span'} mt={-4} style={{position:'relative', marginLeft:'44rem', width:'max-content', fontFamily:'poppins', fontSize:'4rem'}}>
          {companyName}
        </Box>
      </Stack>
    </>
  );
}