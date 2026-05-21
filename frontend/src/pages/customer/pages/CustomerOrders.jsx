import React, { useEffect } from 'react';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';

import ProductCard from '../components/ProductCard';
import { useDispatch, useSelector } from 'react-redux';
import { getSpecificProducts } from '../../../redux/userHandle';
import styled from 'styled-components';

const CustomerOrders = () => {

    const dispatch = useDispatch();

    const { currentUser, loading, specificProductData, responseSpecificProducts } =
        useSelector(state => state.user);

    useEffect(() => {
        dispatch(getSpecificProducts(currentUser._id, "getOrderedProductsByCustomer"));
    }, [dispatch, currentUser]);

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
                            />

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

export default CustomerOrders;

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