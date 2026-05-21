import { useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import AddedToCartSection from '../components/AddedToCartSection';
import OutForDeliverySection from '../components/OutForDeliverySection';

const ShowOrders = () => {

  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%', px: 3, py: 2 }}>
      <Box sx={{ borderBottom: 1, borderColor: 'rgba(15, 23, 42, 0.06)' }}>
        <Tabs 
          value={value} 
          onChange={handleChange} 
          aria-label="basic tabs example"
          sx={{
            '& .MuiTabs-indicator': {
              backgroundColor: '#5B4FCF',
              height: '3px',
              borderRadius: '3px',
            },
            '& .MuiTab-root': {
              fontFamily: '"Montserrat", sans-serif',
              fontWeight: 600,
              textTransform: 'none',
              fontSize: '0.9375rem',
              color: '#64748B',
              transition: 'color 0.2s ease',
              '&.Mui-selected': {
                color: '#5B4FCF',
              },
              '&:hover': {
                color: '#5B4FCF',
                opacity: 0.85,
              }
            }
          }}
        >
          <Tab label="Added To Cart" {...a11yProps(0)} />
          <Tab label="Out For Delivery" {...a11yProps(1)} />
          <Tab label="Completed Orders" {...a11yProps(2)} />
          <Tab label="Cancelled Orders" {...a11yProps(3)} />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        <AddedToCartSection />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <OutForDeliverySection />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        0 Completed Orders
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        0 Cancelled Orders
      </CustomTabPanel>
    </Box>
  );
}

export default ShowOrders

const CustomTabPanel = ({ children, value, index, ...other }) => {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

const a11yProps = (index) => {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}