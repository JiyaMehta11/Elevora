import React, { useEffect, useState } from 'react';
import Menu from '@mui/material/Menu';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import { listClasses } from '@mui/material/List';
import Typography from '@mui/material/Typography';
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';

import ProductCard from '../components/ProductCard';
import { useDispatch, useSelector } from 'react-redux';
import { getSpecificProducts } from '../../../redux/userHandle';
import styled from 'styled-components';

const CustomerOrders = () => {

    const dispatch = useDispatch()

    const { currentUser, loading, specificProductData, responseSpecificProducts } = useSelector(state => state.user);

    useEffect(() => {
        dispatch(getSpecificProducts(currentUser._id, "getOrderedProductsByCustomer"));
    }, [dispatch, currentUser]);

    const sortOptions = [
        { value: 'oldest', label: 'Oldest' },
        { value: 'newest', label: 'Newest' }
    ];

    const [open, setOpen] = useState(null);
    const [selectedOption, setSelectedOption] = useState('newest');

    const handleOpen = (event) => {
        setOpen(event.currentTarget);
    };

    const handleClose = () => {
        setOpen(null);
    };

    const handleMenuItemClick = (value) => {
        setSelectedOption(value);
        handleClose();
    };

    return (
        <>
            {loading ?
                <StatusBox>
                    Loading your orders...
                </StatusBox>
                :
                <>
                    {responseSpecificProducts ?
                        <StatusBox>
                            No orders yet
                        </StatusBox>
                        :
                        <Container sx={{ py: 3 }}>
                            <Typography sx={{ fontSize: 40, textAlign: "center" }}>
                                My Orders
                            </Typography>
                            <Stack
                                direction="row"
                                alignItems="center"
                                flexWrap="wrap-reverse"
                                justifyContent="flex-end"
                                sx={{ mb: 5 }}
                            >
                                <Stack direction="row" spacing={1} flexShrink={0} sx={{ my: 1 }}>
                                    <Button
                                        disableRipple
                                        color="inherit"
                                        onClick={handleOpen}
                                        endIcon={open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                                    >
                                        Sort By:&nbsp;
                                        <Typography component="span" variant="subtitle2" sx={{ color: 'text.secondary' }}>
                                            {sortOptions.find(option => option.value === selectedOption)?.label}
                                        </Typography>
                                    </Button>

                                    <Menu
                                        open={!!open}
                                        anchorEl={open}
                                        onClose={handleClose}
                                        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                                        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                                        slotProps={{
                                            paper: {
                                                sx: {
                                                    [`& .${listClasses.root}`]: {
                                                        p: 0,
                                                    },
                                                },
                                            },
                                        }}
                                    >
                                        {sortOptions.map((option) => (
                                            <MenuItem
                                                key={option.value}
                                                selected={option.value === selectedOption}
                                                onClick={() => handleMenuItemClick(option.value)}
                                            >
                                                {option.label}
                                            </MenuItem>
                                        ))}
                                    </Menu>
                                </Stack>
                            </Stack>

                            <Grid container spacing={3}>
                                {specificProductData && specificProductData.map((product, index) => (
                                    <Grid key={index} xs={12} sm={6} md={3}>
                                        <ProductCard product={product} />
                                    </Grid>
                                ))}
                            </Grid>

                        </Container>
                    }
                </>
            }
        </>
    );
}

export default CustomerOrders

const StatusBox = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 280px;
  font-size: 1.25rem;
  font-weight: 600;
  font-family: 'Montserrat', sans-serif;
  color: #64748B;
`;